'use strict';
// Shared answer comparison: formatting must not turn an equivalent answer into an error.
(function (scope) {
  function normalize(value) {
    return String(value ?? '').normalize('NFKC').trim().toLocaleLowerCase('ru').replace(/ё/g, 'е')
      .replace(/[.!?]+$/, '').replace(/\s+/g, ' ')
      .replace(/(\d),(?=\d)/g, '$1.')
      .replace(/(\d)\s*(см|мм|с)(?=\s|$)/gu, '$1 $2');
  }
  function isMissing(question, value) {
    return (question.allowMissing || []).some(item => normalize(item) === normalize(value));
  }
  function isCorrect(question, value, expected) {
    if (question.options) return (question.acceptedOptions || [expected]).includes(String(value));
    if (question.mode !== 'short') return false;
    if (question.match === 'quantity') {
      const decimal = text => normalize(text).replace(/−/g, '-').replace(/(?<=\d) (?=\d{3}(?:\D|$))/g, '');
      const parsed = decimal(value).match(/^([+-]?\d+(?:\.\d+)?)\s*(.*)$/);
      if (!parsed) return question.accepted.some(item => normalize(item) === normalize(value));
      const unit = text => normalize(text).replace(/\s/g, '').replace('°c', '°с');
      if (parsed[2] && unit(parsed[2]) !== unit(question.unit)) return false;
      return Number(parsed[1]) === Number(decimal(expected));
    }
    if (question.match === 'pairs') {
      const numbers = String(value).match(/\d+/g) || [];
      if (numbers.length !== 6) return false;
      return [0, 2, 4].map(i => numbers.slice(i, i + 2).sort().join('-')).sort().join(';') === '1-4;2-5;3-6';
    }
    if (question.match === 'letter-order') return normalize(value).replace(/[^а-я]/g, '') === 'бва';
    const counts = { '0': ['0', 'ноль', 'нуль'], '1': ['1', 'один', 'одна'], '2': ['2', 'два', 'две'], '3': ['3', 'три'], '4': ['4', 'четыре'] };
    const accepted = question.answer === 'dynamic' ? counts[String(expected)] : question.accepted || [expected];
    return (accepted || []).some(item => normalize(item) === normalize(value));
  }
  scope.PracticeAnswers = { normalize, isCorrect, isMissing };
  if (typeof module !== 'undefined') module.exports = scope.PracticeAnswers;
})(globalThis);
