import assert from 'node:assert/strict'
import test from 'node:test'
import { BUDGETS, budgetText, dateText, DEFAULT_BUDGET, readCall, readQuote } from './quote.ts'

test('budget wording and range', () => {
  assert.equal(budgetText('SGD', 5), 'Under S$5k')
  assert.equal(budgetText('SGD', 12), 'About S$12k')
  assert.equal(budgetText('MYR', 150), 'RM150k or more')
  for (const bad of [0, 51, 1.5, NaN]) assert.equal(budgetText('SGD', bad), 'Not given')
  for (const [currency, { min, max, step }] of Object.entries(BUDGETS)) {
    assert.equal((DEFAULT_BUDGET - min) % step, 0, `${currency} default sits on a step`)
    assert.equal((max - min) % step, 0, `${currency} can reach its highest value`)
  }
})

test('launch date reads dd mmm yyyy', () => {
  assert.equal(dateText('2027-03-05'), '05 Mar 2027')
  for (const bad of ['', '2027-13-01', '5/3/2027']) assert.equal(dateText(bad), '')
})

test('a full request, as the server reads it', () => {
  const form = new FormData()
  const values = { need: 'Online store', project: 'x', currency: 'MYR', budget: '45', budget_set: 'yes', launch: '2027-09-15', name: 'A', email: 'a@b.co', phone: '012 345 6789' }
  for (const [key, value] of Object.entries(values)) form.append(key, value)
  const { quote, valid } = readQuote(form)
  assert.equal(valid, true)
  assert.equal(quote.budget, 'About RM45k')
  assert.equal(quote.launch, '15 Sep 2027')
  form.delete('budget_set')
  assert.equal(readQuote(form).quote.budget, 'About RM45k (slider not moved)')
})

test('an email or a phone number is enough, but a broken one is caught', () => {
  const errors = (email, phone) => {
    const form = new FormData()
    for (const [key, value] of Object.entries({ need: 'Not sure yet', project: 'x', name: 'A', email, phone })) form.append(key, value)
    return Object.keys(readQuote(form).errors)
  }
  assert.deepEqual(errors('a@b.co', ''), [])
  assert.deepEqual(errors('', '012 345 6789'), [])
  assert.deepEqual(errors('', ''), ['email'])
  assert.deepEqual(errors('a@b', '012 345 6789'), ['email'])
  assert.deepEqual(errors('a@b.co', '123'), ['phone'])
})

test('a call needs a name and a number, nothing else', () => {
  const form = new FormData()
  assert.deepEqual(Object.keys(readCall(form).errors), ['name', 'phone'])
  form.append('name', 'A')
  form.append('phone', '012 345 6789')
  form.append('time', 'Midnight')
  const { call, valid } = readCall(form)
  assert.equal(valid, true)
  assert.equal(call.time, 'Any time')
  assert.equal(call.day, '')
  form.append('day', '2027-02-03')
  assert.equal(readCall(form).call.day, '03 Feb 2027')
})
