_declareType_6(
  "Multiset",
  false,
  "Multiset",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Unordered",
  ],
  ["valuesAndCounts"],
  "@Dictionary",
);
_declareMethodList_3(["Multiset"], "Multiset", [[
  ["IdentitySet", "multisetToIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoCgkJCXNlbGYudmFsdWVzQW5kQ291bnRzLmtleXMKCQkpCgl9",
  function (_self) {
    return _IdentitySet_1(_keys_1(_valuesAndCounts_1(_self)));
  },
], [
  ["List", "multitsetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    _do_2(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["Map", "multisetToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lkZW50aXR5TXVsdGlzZXQuaWYgewoJCQlzZWxmLnZhbHVlc0FuZENvdW50cwoJCX0gewoJCQlzZWxmLmVycm9yKCdtdWx0aXNldFRvTWFwJykKCQl9Cgl9",
  function (_self) {
    return _if_3(_isIdentityMultiset_1(_self), function () {
      return _valuesAndCounts_1(_self);
    }, function () {
      return _error_2(_self, "multisetToMap");
    });
  },
], [
  ["Set", "multisetToSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJU2V0KAoJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5rZXlzLAoJCQlzZWxmLmNvbXBhcmF0b3IKCQkpCgl9",
  function (_self) {
    return _Set_2(_keys_1(_valuesAndCounts_1(_self)), _comparator_1(_self));
  },
], [
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYWRkV2l0aE9jY3VycmVuY2VzIShhbk9iamVjdCwgMUwpCgl9",
  function (_self, _anObject) {
    return _addWithOccurrencesInPlace_3(_self, _anObject, 1n);
  },
], [
  ["addWithOccurrencesInPlace"],
  ["self", "anObject", "anInteger"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW50ZWdlciB8CgkJc2VsZi51bmNoZWNrZWRBZGRXaXRoT2NjdXJyZW5jZXMhKGFuT2JqZWN0LCBhbkludGVnZXIpCgl9",
  function (_self, _anObject, _anInteger) {
    return _uncheckedAddWithOccurrencesInPlace_3(_self, _anObject, _anInteger);
  },
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuYXNzb2NpYXRpb25zCgl9",
  function (_self) {
    return _associations_1(_valuesAndCounts_1(_self));
  },
], [
  ["comparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuY29tcGFyYXRvcgoJfQ==",
  function (_self) {
    return _comparator_1(_valuesAndCounts_1(_self));
  },
], [
  ["countsAndElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShbZWFjaC5rZXksIGVhY2gudmFsdWVdKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    _associationsDo_2(_valuesAndCounts_1(_self), function (_each) {
      return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
    });
    return _answer;
  },
], [
  ["cumulativeCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHMgPSBzZWxmLnNpemUgLyAxMDAuMDsKCQlsZXQgbiA9IDAuMDsKCQlzZWxmLnNvcnRlZENvdW50cy5jb2xsZWN0IHsgOmEgfAoJCQluIDo9IG4gKyBhLmtleTsKCQkJKG4gLyBzLnJvdW5kKDAuMSkpIC0+IGEudmFsdWUKCQl9Cgl9",
  function (_self) {
    let _s = _solidus_2(_size_1(_self), 100.0);
    let _n = 0.0;
    return _collect_2(_sortedCounts_1(_self), function (_a) {
      _n = _plusSign_2(_n, _key_1(_a));
      return _hyphenMinusGreaterThanSign_2(
        _solidus_2(_n, _round_2(_s, 0.1)),
        _value_1(_a),
      );
    });
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlLnRpbWVzUmVwZWF0IHsKCQkJCWFGdW5jdGlvbihlYWNoLmtleSkKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _associationsDo_2(_valuesAndCounts_1(_self), function (_each) {
      return _timesRepeat_2(_value_1(_each), function () {
        return _aFunction_1(_key_1(_each));
      });
    });
  },
], [
  ["elementsAndCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShbZWFjaC5rZXksIGVhY2gudmFsdWVdKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    _associationsDo_2(_valuesAndCounts_1(_self), function (_each) {
      return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
    });
    return _answer;
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmluY2x1ZGVzSW5kZXgoYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _includesIndex_2(_valuesAndCounts_1(_self), _anObject);
  },
], [
  ["intersection"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3OwoJCXNlbGYuYXNzb2NpYXRpb25zLmRvIHsgOmVhY2ggfAoJCQlsZXQgeCA9IGVhY2gua2V5OwoJCQlsZXQgaSA9IGVhY2gudmFsdWU7CgkJCWxldCBqID0gb3BlcmFuZC5vY2N1cnJlbmNlc09mKHgpOwoJCQlsZXQgayA9IGkubWluKGopOwoJCQkoayA+IDBMKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZFdpdGhPY2N1cnJlbmNlcyEoeCwgaykKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _operand) {
    let _answer = _new_1(_self);
    _do_2(_associations_1(_self), function (_each) {
      let _x = _key_1(_each);
      let _i = _value_1(_each);
      let _j = _occurrencesOf_2(_operand, _x);
      let _k = _min_2(_i, _j);
      return _ifTrue_2(_greaterThanSign_2(_k, 0n), function () {
        return _addWithOccurrencesInPlace_3(_answer, _x, _k);
      });
    });
    return _answer;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc011bHRpc2V0ICYgewoJCQlzZWxmLnNpemUgPSBvcGVyYW5kLnNpemUgJiB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5hc3NvY2lhdGlvbnNBbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCW9wZXJhbmQub2NjdXJyZW5jZXNPZihlYWNoLmtleSkgPSBlYWNoLnZhbHVlCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _operand) {
    return _ampersand_2(_isMultiset_1(_operand), function () {
      return _ampersand_2(
        _equalsSign_2(_size_1(_self), _size_1(_operand)),
        function () {
          return _associationsAllSatisfy_2(
            _valuesAndCounts_1(_self),
            function (_each) {
              return _equalsSign_2(
                _occurrencesOf_2(_operand, _key_1(_each)),
                _value_1(_each),
              );
            },
          );
        },
      );
    });
  },
], [
  ["isEqualityMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wYXJhdG9yID09ID0KCX0=",
  function (_self) {
    return _equalsSignEqualsSign_2(_comparator_1(_self), _equalsSign_2);
  },
], [
  ["isIdentityMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wYXJhdG9yID09ID09Cgl9",
  function (_self) {
    return _equalsSignEqualsSign_2(
      _comparator_1(_self),
      _equalsSignEqualsSign_2,
    );
  },
], [
  ["keySort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRFbGVtZW50cwoJfQ==",
  function (_self) {
    return _sortedElements_1(_self);
  },
], [
  ["maximum", "max"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuaW5kaWNlcy5yZWR1Y2UobWF4LzIpCgl9",
  function (_self) {
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _max_2);
  },
], [
  ["minimum", "min"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuaW5kaWNlcy5yZWR1Y2UobWluLzIpCgl9",
  function (_self) {
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _min_2);
  },
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmF0SWZBYnNlbnQoYW5PYmplY3QpIHsKCQkJMEwKCQl9Cgl9",
  function (_self, _anObject) {
    return _atIfAbsent_3(_valuesAndCounts_1(_self), _anObject, function () {
      return 0n;
    });
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMgOj0gc2VsZi52YWx1ZXNBbmRDb3VudHMuY29weQoJfQ==",
  function (_self) {
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMgOj0gc2VsZi52YWx1ZXNBbmRDb3VudHMuY29weQoJfQ==",
  function (_self) {
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  },
], [
  ["randomChoice"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBlID0gc2VsZi52YWx1ZXNBbmRDb3VudHMua2V5czsKCQlsZXQgdyA9IHNlbGYudmFsdWVzQW5kQ291bnRzLnZhbHVlczsKCQlyLnJhbmRvbVdlaWdodGVkQ2hvaWNlKGUsIHcsIHNoYXBlKQoJfQ==",
  function (_self, _r, _shape) {
    let _e = _keys_1(_valuesAndCounts_1(_self));
    let _w = _values_1(_valuesAndCounts_1(_self));
    return _randomWeightedChoice_4(_r, _e, _w, _shape);
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMucmVtb3ZlQWxsIQoJfQ==",
  function (_self) {
    return _removeAllInPlace_1(_valuesAndCounts_1(_self));
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "whenAbsent/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDp3aGVuQWJzZW50LzAgfAoJCXNlbGYuaW5jbHVkZXMob2xkT2JqZWN0KS5pZiB7CgkJCWxldCBjb3VudCA9IHNlbGYudmFsdWVzQW5kQ291bnRzW29sZE9iamVjdF07CgkJCShjb3VudCA9IDFMKS5pZiB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5yZW1vdmVLZXkhKG9sZE9iamVjdCkKCQkJfSB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50c1tvbGRPYmplY3RdIDo9IGNvdW50IC0gMUwKCQkJfQoJCX0gewoJCQl3aGVuQWJzZW50KCkKCQl9OwoJCW9sZE9iamVjdAoJfQ==",
  function (_self, _oldObject, _whenAbsent_0) {
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _oldObject, _whenAbsent_0",
    );

    _if_3(_includes_2(_self, _oldObject), function () {
      let _count = _at_2(_valuesAndCounts_1(_self), _oldObject);
      return _if_3(_equalsSign_2(_count, 1n), function () {
        return _removeKeyInPlace_2(_valuesAndCounts_1(_self), _oldObject);
      }, function () {
        return _putInPlace_3(
          _valuesAndCounts_1(_self),
          _oldObject,
          _hyphenMinus_2(_count, 1n),
        );
      });
    }, function () {
      return _whenAbsent_0();
    });
    return _oldObject;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhbGx5ID0gMEw7CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuZG8geyA6ZWFjaCB8CgkJCXRhbGx5IDo9IHRhbGx5ICsgZWFjaAoJCX07CgkJdGFsbHkKCX0=",
  function (_self) {
    let _tally = 0n;
    _do_2(_valuesAndCounts_1(_self), function (_each) {
      return _tally = _plusSign_2(_tally, _each);
    });
    return _tally;
  },
], [
  ["sortedCounts"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYKCQkudmFsdWVzQW5kQ291bnRzCgkJLmFzc29jaWF0aW9uc1N3YXBwZWQKCQkuc29ydEJ5IShhRnVuY3Rpb24vMikKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _sortByInPlace_2(
      _associationsSwapped_1(_valuesAndCounts_1(_self)),
      _aFunction_2,
    );
  },
], [
  ["sortedCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRDb3VudHMoc3VjY2VlZHMvMikKCX0=",
  function (_self) {
    return _sortedCounts_2(_self, _succeeds_2);
  },
], [
  ["sortedElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS52YWx1ZXNBbmRDb3VudHMKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnRCeU9uIShwcmVjZWRlcy8yLCBrZXkvMSkKCX0=",
  function (_self) {
    return _sortByOnInPlace_3(
      _associations_1(_valuesAndCounts_1(_self)),
      _precedes_2,
      _key_1,
    );
  },
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6dW51c2VkIHwKCQkJc2VsZi5jb21wYXJhdG9yLmNvbXBhcmF0b3JUb011bHRpc2V0CgkJfQoJfQ==",
  function (_self) {
    return function (_unused) {
      return _comparatorToMultiset_1(_comparator_1(_self));
    };
  },
], [
  ["sum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lcnJvcignc3VtOiBlbXB0eScpCgkJfSB7CgkJCWxldCBzdW0gPSAwTDsKCQkJc2VsZi52YWx1ZXNBbmRDb3VudHMud2l0aEluZGV4RG8geyA6Y291bnQgOnZhbHVlIHwKCQkJCXN1bSA6PSBzdW0gKyAodmFsdWUgKiBjb3VudCkKCQkJfTsKCQkJc3VtCgkJfQoJfQ==",
  function (_self) {
    return _ifEmpty_3(_self, function () {
      return _error_2(_self, "sum: empty");
    }, function () {
      let _sum = 0n;
      _withIndexDo_2(_valuesAndCounts_1(_self), function (_count, _value) {
        return _sum = _plusSign_2(_sum, _asterisk_2(_value, _count));
      });
      return _sum;
    });
  },
], [
  ["uncheckedAddWithOccurrencesInPlace"],
  ["self", "anObject", "anInteger"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW50ZWdlciB8CgkJbGV0IGRpY3Rpb25hcnkgPSBzZWxmLnZhbHVlc0FuZENvdW50czsKCQlkaWN0aW9uYXJ5LmluY2x1ZGVzSW5kZXgoYW5PYmplY3QpLmlmIHsKCQkJZGljdGlvbmFyeVthbk9iamVjdF0gOj0gZGljdGlvbmFyeVthbk9iamVjdF0gKyBhbkludGVnZXIKCQl9IHsKCQkJZGljdGlvbmFyeVthbk9iamVjdF0gOj0gYW5JbnRlZ2VyCgkJfTsKCQlhbk9iamVjdAoJfQ==",
  function (_self, _anObject, _anInteger) {
    let _dictionary = _valuesAndCounts_1(_self);
    _if_3(_includesIndex_2(_dictionary, _anObject), function () {
      return _putInPlace_3(
        _dictionary,
        _anObject,
        _plusSign_2(_at_2(_dictionary, _anObject), _anInteger),
      );
    }, function () {
      return _putInPlace_3(_dictionary, _anObject, _anInteger);
    });
    return _anObject;
  },
], [
  ["valueSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2lhdGlvbnMuc29ydEJ5T24hKHByZWNlZGVzLzIsIHZhbHVlLzEpCgl9",
  function (_self) {
    return _sortByOnInPlace_3(_associations_1(_self), _precedes_2, _value_1);
  },
]]);
_declareMethodList_3(["@Dictionary"], "Multiset", [[
  ["Multiset", "dictionaryToMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkTXVsdGlzZXQoc2VsZikKCX0=",
  function (_self) {
    return _uncheckedMultiset_1(_self);
  },
], [
  ["Multiset"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5lcnJvcignTXVsdGlzZXQvMjogbm90IGRlZmluZWQgYXQgQERpY3Rpb25hcnknKQoJfQ==",
  function (_self, _operand) {
    return _error_2(_self, "Multiset/2: not defined at @Dictionary");
  },
]]);
_declareMethodList_3(["List"], "Multiset", [[
  ["assocationListToMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2F0aW9uTGlzdFRvRGljaW9uYXJ5LmRpY3Rpb25hcnlUb011bHRpc2V0Cgl9",
  function (_self) {
    return _dictionaryToMultiset_1(_assocationListToDicionary_1(_self));
  },
], [
  ["inferredMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzSW1tZWRpYXRlLzEpLmlmIHsKCQkJTXVsdGlzZXQoc2VsZiwgPT0pCgkJfSB7CgkJCU11bHRpc2V0KHNlbGYsID0pCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_allTrue_2(_self, _isImmediate_1), function () {
      return _Multiset_2(_self, _equalsSignEqualsSign_2);
    }, function () {
      return _Multiset_2(_self, _equalsSign_2);
    });
  },
], [
  ["sortedCounts"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZENvdW50cwoJfQ==",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _sortedCounts_1(_Multiset_2(_self, _comparator_2));
  },
], [
  ["sortedElements"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZEVsZW1lbnRzCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  },
]]);
_declareMethodList_3(["Function"], "Multiset", [[
  ["comparatorToMultiset"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldCgKCQkJY29tcGFyYXRvclRvRGljdGlvbmFyeShjb21wYXJhdG9yLzIpCgkJKQoJfQ==",
  function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    );

    return _Multiset_1(_comparatorToDictionary_1(_comparator_2));
  },
]]);
_declareMethodList_3(["@Collection"], "Multiset", [[
  ["Multiset", "collectionToMultiset"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLmlzRGljdGlvbmFyeS5pZlRydWUgewoJCQlzZWxmLmVycm9yKCdjb2xsZWN0aW9uVG9NdWx0aXNldDogbm90IGRlZmluZWQgYXQgQERpY3Rpb25hcnknKQoJCX07CgkJbGV0IGFuc3dlciA9IGNvbXBhcmF0b3JUb011bHRpc2V0KGNvbXBhcmF0b3IvMik7CgkJYW5zd2VyLmFkZEFsbCEoc2VsZik7CgkJYW5zd2VyCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    _ifTrue_2(_isDictionary_1(_self), function () {
      return _error_2(
        _self,
        "collectionToMultiset: not defined at @Dictionary",
      );
    });
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  },
], [
  ["Multiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZiwgPSkKCX0=",
  function (_self) {
    return _Multiset_2(_self, _equalsSign_2);
  },
], [
  ["histogramOf"],
  ["self", "comparator/2", "aFunction/1"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIDphRnVuY3Rpb24vMSB8CgkJbGV0IGFuc3dlciA9IGNvbXBhcmF0b3JUb011bHRpc2V0KGNvbXBhcmF0b3IvMik7CgkJc2VsZi5jb2xsZWN0SW50byEoYUZ1bmN0aW9uLzEsIGFuc3dlcik7CgkJYW5zd2VyCgl9",
  function (_self, _comparator_2, _aFunction_1) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _comparator_2, _aFunction_1",
    );

    let _answer = _comparatorToMultiset_1(_comparator_2);
    _collectIntoInPlace_3(_self, _aFunction_1, _answer);
    return _answer;
  },
], [
  ["inferredMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzSW1tZWRpYXRlLzEpLmlmIHsKCQkJTXVsdGlzZXQoc2VsZiwgPT0pCgkJfSB7CgkJCU11bHRpc2V0KHNlbGYsID0pCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_allTrue_2(_self, _isImmediate_1), function () {
      return _Multiset_2(_self, _equalsSignEqualsSign_2);
    }, function () {
      return _Multiset_2(_self, _equalsSign_2);
    });
  },
]]);
_declareMethodList_3(["List"], "Multiset", [[
  ["commonest"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgYnlDb3VudCA9IE11bHRpc2V0KHNlbGYsIGNvbXBhcmF0b3IvMikuc29ydGVkQ291bnRzOwoJCWxldCBjb3VudCA9IGJ5Q291bnQuZmlyc3Qua2V5OwoJCWJ5Q291bnQuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmtleSA9IGNvdW50CgkJfS5jb2xsZWN0KHZhbHVlLzEpCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    let _byCount = _sortedCounts_1(_Multiset_2(_self, _comparator_2));
    let _count = _key_1(_first_1(_byCount));
    return _collect_2(
      _select_2(_byCount, function (_each) {
        return _equalsSign_2(_key_1(_each), _count);
      }),
      _value_1,
    );
  },
], [
  ["commonest"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25lc3QoPSkKCX0=",
  function (_self) {
    return _commonest_2(_self, _equalsSign_2);
  },
], [
  ["counts"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZEVsZW1lbnRzCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  },
], [
  ["counts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudHMoPSkKCX0=",
  function (_self) {
    return _counts_2(_self, _equalsSign_2);
  },
], [
  ["multisetIntersection"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6eCB8CgkJCU11bHRpc2V0KHgsIGNvbXBhcmF0b3IvMikKCQl9LnJlZHVjZShpbnRlcnNlY3Rpb24vMikKCX0=",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _reduce_2(
      _collect_2(_self, function (_x) {
        return _Multiset_2(_x, _comparator_2);
      }),
      _intersection_2,
    );
  },
]]);
_declareMethodList_3(["String"], "Multiset", [[
  ["counts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmNvdW50cwoJfQ==",
  function (_self) {
    return _counts_1(_characters_1(_self));
  },
]]);
