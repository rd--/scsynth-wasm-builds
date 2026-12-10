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
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi52YWx1ZXNBbmRDb3VudHMua2V5cykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_keys_1(_valuesAndCounts_1(_self)));
  }, ["self"]),
], [
  ["List", "multitsetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["Map", "multisetToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lkZW50aXR5TXVsdGlzZXQuaWYgewoJCQlzZWxmLnZhbHVlc0FuZENvdW50cwoJCX0gewoJCQlzZWxmLmVycm9yKCdtdWx0aXNldFRvTWFwJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentityMultiset_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _valuesAndCounts_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "multisetToMap");
      }, []),
    );
  }, ["self"]),
], [
  ["Set", "multisetToSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJU2V0KAoJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5rZXlzLAoJCQlzZWxmLmNvbXBhcmF0b3IKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Set_2(_keys_1(_valuesAndCounts_1(_self)), _comparator_1(_self));
  }, ["self"]),
], [
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYWRkV2l0aE9jY3VycmVuY2VzIShhbk9iamVjdCwgMUwpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addWithOccurrencesInPlace_3(_self, _anObject, 1n);
  }, ["self", "anObject"]),
], [
  ["addWithOccurrencesInPlace"],
  ["self", "anObject", "anInteger"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW50ZWdlciB8CgkJc2VsZi51bmNoZWNrZWRBZGRXaXRoT2NjdXJyZW5jZXMoYW5PYmplY3QsIGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anObject, _anInteger) {
    /* Statements */
    return _uncheckedAddWithOccurrences_3(_self, _anObject, _anInteger);
  }, ["self", "anObject", "anInteger"]),
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuYXNzb2NpYXRpb25zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _associations_1(_valuesAndCounts_1(_self));
  }, ["self"]),
], [
  ["comparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuY29tcGFyYXRvcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _comparator_1(_valuesAndCounts_1(_self));
  }, ["self"]),
], [
  ["countsAndElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShbZWFjaC5rZXksIGVhY2gudmFsdWVdKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["cumulativeCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHMgPSBzZWxmLnNpemUgLyAxMDAuMDsKCQlsZXQgbiA9IDAuMDsKCQlzZWxmLnNvcnRlZENvdW50cy5jb2xsZWN0IHsgOmEgfAoJCQluIDo9IG4gKyBhLmtleTsKCQkJKG4gLyBzLnJvdW5kKDAuMSkpIC0+IGEudmFsdWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _s = _solidus_2(_size_1(_self), 100.0);
    let _n = 0.0;
    return _collect_2(
      _sortedCounts_1(_self),
      sl.annotateFunction(function (_a) {
        /* Statements */
        _n = _plusSign_2(_n, _key_1(_a));
        return _hyphenMinusGreaterThanSign_2(
          _solidus_2(_n, _round_2(_s, 0.1)),
          _value_1(_a),
        );
      }, ["a"]),
    );
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlLnRpbWVzUmVwZWF0IHsKCQkJCWFGdW5jdGlvbihlYWNoLmtleSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _timesRepeat_2(
          _value_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_key_1(_each));
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["elementsAndCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShbZWFjaC5rZXksIGVhY2gudmFsdWVdKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmluY2x1ZGVzSW5kZXgoYW5PYmplY3QpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includesIndex_2(_valuesAndCounts_1(_self), _anObject);
  }, ["self", "anObject"]),
], [
  ["intersection"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3OwoJCXNlbGYuYXNzb2NpYXRpb25zLmRvIHsgOmVhY2ggfAoJCQlsZXQgeCA9IGVhY2gua2V5OwoJCQlsZXQgaSA9IGVhY2gudmFsdWU7CgkJCWxldCBqID0gb3BlcmFuZC5vY2N1cnJlbmNlc09mKHgpOwoJCQlsZXQgayA9IGkubWluKGopOwoJCQkoayA+IDBMKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZFdpdGhPY2N1cnJlbmNlcyEoeCwgaykKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _associations_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _x = _key_1(_each);
        let _i = _value_1(_each);
        let _j = _occurrencesOf_2(_operand, _x);
        let _k = _min_2(_i, _j);
        return _ifTrue_2(
          _greaterThanSign_2(_k, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addWithOccurrencesInPlace_3(_answer, _x, _k);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "operand"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc011bHRpc2V0ICYgewoJCQlzZWxmLnNpemUgPSBvcGVyYW5kLnNpemUgJiB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5hc3NvY2lhdGlvbnNBbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCW9wZXJhbmQub2NjdXJyZW5jZXNPZihlYWNoLmtleSkgPSBlYWNoLnZhbHVlCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _ampersand_2(
      _isMultiset_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_self), _size_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _associationsAllSatisfy_2(
              _valuesAndCounts_1(_self),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _equalsSign_2(
                  _occurrencesOf_2(_operand, _key_1(_each)),
                  _value_1(_each),
                );
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["isEqualityMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wYXJhdG9yID09ID0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2(_comparator_1(_self), _equalsSign_2);
  }, ["self"]),
], [
  ["isIdentityMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wYXJhdG9yID09ID09Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2(
      _comparator_1(_self),
      _equalsSignEqualsSign_2,
    );
  }, ["self"]),
], [
  ["keySort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRFbGVtZW50cwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedElements_1(_self);
  }, ["self"]),
], [
  ["maximum", "max"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuaW5kaWNlcy5yZWR1Y2UobWF4LzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _max_2);
  }, ["self"]),
], [
  ["minimum", "min"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuaW5kaWNlcy5yZWR1Y2UobWluLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _min_2);
  }, ["self"]),
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudmFsdWVzQW5kQ291bnRzLmF0SWZBYnNlbnQoYW5PYmplY3QpIHsKCQkJMEwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _atIfAbsent_3(
      _valuesAndCounts_1(_self),
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMgOj0gc2VsZi52YWx1ZXNBbmRDb3VudHMuY29weQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMgOj0gc2VsZi52YWx1ZXNBbmRDb3VudHMuY29weQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  }, ["self"]),
], [
  ["randomChoice"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBlID0gc2VsZi52YWx1ZXNBbmRDb3VudHMua2V5czsKCQlsZXQgdyA9IHNlbGYudmFsdWVzQW5kQ291bnRzLnZhbHVlczsKCQlyLnJhbmRvbVdlaWdodGVkQ2hvaWNlKGUsIHcsIHNoYXBlKQoJfQ==",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _e = _keys_1(_valuesAndCounts_1(_self));
    let _w = _values_1(_valuesAndCounts_1(_self));
    return _randomWeightedChoice_4(_r, _e, _w, _shape);
  }, ["self", "r", "shape"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMucmVtb3ZlQWxsIQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_valuesAndCounts_1(_self));
  }, ["self"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "whenAbsent/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDp3aGVuQWJzZW50LzAgfAoJCXNlbGYuaW5jbHVkZXMob2xkT2JqZWN0KS5pZiB7CgkJCWxldCBjb3VudCA9IHNlbGYudmFsdWVzQW5kQ291bnRzW29sZE9iamVjdF07CgkJCShjb3VudCA9IDFMKS5pZiB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50cy5yZW1vdmVLZXkhKG9sZE9iamVjdCkKCQkJfSB7CgkJCQlzZWxmLnZhbHVlc0FuZENvdW50c1tvbGRPYmplY3RdIDo9IGNvdW50IC0gMUwKCQkJfQoJCX0gewoJCQl3aGVuQWJzZW50KCkKCQl9OwoJCW9sZE9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _oldObject, _whenAbsent_0) {
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _oldObject, _whenAbsent_0",
    ); /* Statements */
    _if_3(
      _includes_2(_self, _oldObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _count = _at_2(_valuesAndCounts_1(_self), _oldObject);
        return _if_3(
          _equalsSign_2(_count, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeKeyInPlace_2(_valuesAndCounts_1(_self), _oldObject);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(
              _valuesAndCounts_1(_self),
              _oldObject,
              _hyphenMinus_2(_count, 1n),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenAbsent_0();
      }, []),
    );
    return _oldObject;
  }, ["self", "oldObject", "whenAbsent/0"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhbGx5ID0gMEw7CgkJc2VsZi52YWx1ZXNBbmRDb3VudHMuZG8geyA6ZWFjaCB8CgkJCXRhbGx5IDo9IHRhbGx5ICsgZWFjaAoJCX07CgkJdGFsbHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _tally = 0n;
    _do_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _tally = _plusSign_2(_tally, _each);
      }, ["each"]),
    );
    return _tally;
  }, ["self"]),
], [
  ["sortedCounts"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYKCQkudmFsdWVzQW5kQ291bnRzCgkJLmFzc29jaWF0aW9uc1N3YXBwZWQKCQkuc29ydEJ5IShhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _sortByInPlace_2(
      _associationsSwapped_1(_valuesAndCounts_1(_self)),
      _aFunction_2,
    );
  }, ["self", "aFunction/2"]),
], [
  ["sortedCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRDb3VudHMoc3VjY2VlZHMvMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedCounts_2(_self, _succeeds_2);
  }, ["self"]),
], [
  ["sortedElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS52YWx1ZXNBbmRDb3VudHMKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnRCeU9uIShwcmVjZWRlcy8yLCBrZXkvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortByOnInPlace_3(
      _associations_1(_valuesAndCounts_1(_self)),
      _precedes_2,
      _key_1,
    );
  }, ["self"]),
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6dW51c2VkIHwKCQkJc2VsZi5jb21wYXJhdG9yLmNvbXBhcmF0b3JUb011bHRpc2V0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_unused) {
      /* Statements */
      return _comparatorToMultiset_1(_comparator_1(_self));
    }, ["unused"]);
  }, ["self"]),
], [
  ["sum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lcnJvcignc3VtOiBlbXB0eScpCgkJfSB7CgkJCWxldCBzdW0gPSAwTDsKCQkJc2VsZi52YWx1ZXNBbmRDb3VudHMud2l0aEluZGV4RG8geyA6Y291bnQgOnZhbHVlIHwKCQkJCXN1bSA6PSBzdW0gKyAodmFsdWUgKiBjb3VudCkKCQkJfTsKCQkJc3VtCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "sum: empty");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _sum = 0n;
        _withIndexDo_2(
          _valuesAndCounts_1(_self),
          sl.annotateFunction(function (_count, _value) {
            /* Statements */
            return _sum = _plusSign_2(_sum, _asterisk_2(_value, _count));
          }, ["count", "value"]),
        );
        return _sum;
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedAddWithOccurrences"],
  ["self", "anObject", "anInteger"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFuSW50ZWdlciB8CgkJbGV0IGRpY3Rpb25hcnkgPSBzZWxmLnZhbHVlc0FuZENvdW50czsKCQlkaWN0aW9uYXJ5LmluY2x1ZGVzSW5kZXgoYW5PYmplY3QpLmlmIHsKCQkJZGljdGlvbmFyeVthbk9iamVjdF0gOj0gZGljdGlvbmFyeVthbk9iamVjdF0gKyBhbkludGVnZXIKCQl9IHsKCQkJZGljdGlvbmFyeVthbk9iamVjdF0gOj0gYW5JbnRlZ2VyCgkJfTsKCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _anInteger) {
    /* Statements */
    let _dictionary = _valuesAndCounts_1(_self);
    _if_3(
      _includesIndex_2(_dictionary, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _dictionary,
          _anObject,
          _plusSign_2(_at_2(_dictionary, _anObject), _anInteger),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_dictionary, _anObject, _anInteger);
      }, []),
    );
    return _anObject;
  }, ["self", "anObject", "anInteger"]),
], [
  ["valueSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2lhdGlvbnMuc29ydEJ5T24hKHByZWNlZGVzLzIsIHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortByOnInPlace_3(_associations_1(_self), _precedes_2, _value_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Dictionary"], "Multiset", [[
  ["Multiset", "dictionaryToMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkTXVsdGlzZXQoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedMultiset_1(_self);
  }, ["self"]),
], [
  ["Multiset"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5lcnJvcignTXVsdGlzZXQvMjogbm90IGRlZmluZWQgYXQgQERpY3Rpb25hcnknKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _error_2(_self, "Multiset/2: not defined at @Dictionary");
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["List"], "Multiset", [[
  ["assocationListToMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2F0aW9uTGlzdFRvRGljaW9uYXJ5LmRpY3Rpb25hcnlUb011bHRpc2V0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dictionaryToMultiset_1(_assocationListToDicionary_1(_self));
  }, ["self"]),
], [
  ["inferredMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzSW1tZWRpYXRlLzEpLmlmIHsKCQkJTXVsdGlzZXQoc2VsZiwgPT0pCgkJfSB7CgkJCU11bHRpc2V0KHNlbGYsID0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allTrue_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSignEqualsSign_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
], [
  ["sortedCounts"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZENvdW50cwoJfQ==",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedCounts_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
], [
  ["sortedElements"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZEVsZW1lbnRzCgl9",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
]]);
_declareMethodList_3(["Function"], "Multiset", [[
  ["comparatorToMultiset"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldCgKCQkJY29tcGFyYXRvclRvRGljdGlvbmFyeShjb21wYXJhdG9yLzIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    ); /* Statements */
    return _Multiset_1(_comparatorToDictionary_1(_comparator_2));
  }, ["comparator/2"]),
]]);
_declareMethodList_3(["@Collection"], "Multiset", [[
  ["Multiset", "collectionToMultiset"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLmlzRGljdGlvbmFyeS5pZlRydWUgewoJCQlzZWxmLmVycm9yKCdjb2xsZWN0aW9uVG9NdWx0aXNldDogbm90IGRlZmluZWQgYXQgQERpY3Rpb25hcnknKQoJCX07CgkJbGV0IGFuc3dlciA9IGNvbXBhcmF0b3JUb011bHRpc2V0KGNvbXBhcmF0b3IvMik7CgkJYW5zd2VyLmFkZEFsbCEoc2VsZik7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    _ifTrue_2(
      _isDictionary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "collectionToMultiset: not defined at @Dictionary",
        );
      }, []),
    );
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "comparator/2"]),
], [
  ["Multiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZiwgPSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Multiset_2(_self, _equalsSign_2);
  }, ["self"]),
], [
  ["histogramOf"],
  ["self", "comparator/2", "aFunction/1"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIDphRnVuY3Rpb24vMSB8CgkJbGV0IGFuc3dlciA9IGNvbXBhcmF0b3JUb011bHRpc2V0KGNvbXBhcmF0b3IvMik7CgkJc2VsZi5jb2xsZWN0SW50byEoYUZ1bmN0aW9uLzEsIGFuc3dlcik7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _comparator_2, _aFunction_1) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _comparator_2, _aFunction_1",
    ); /* Statements */
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _collectIntoInPlace_3(_self, _aFunction_1, _answer);
    return _answer;
  }, ["self", "comparator/2", "aFunction/1"]),
], [
  ["inferredMultiset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzSW1tZWRpYXRlLzEpLmlmIHsKCQkJTXVsdGlzZXQoc2VsZiwgPT0pCgkJfSB7CgkJCU11bHRpc2V0KHNlbGYsID0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allTrue_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSignEqualsSign_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Multiset", [[
  ["commonest"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgYnlDb3VudCA9IE11bHRpc2V0KHNlbGYsIGNvbXBhcmF0b3IvMikuc29ydGVkQ291bnRzOwoJCWxldCBjb3VudCA9IGJ5Q291bnQuZmlyc3Qua2V5OwoJCWJ5Q291bnQuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmtleSA9IGNvdW50CgkJfS5jb2xsZWN0KHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    let _byCount = _sortedCounts_1(_Multiset_2(_self, _comparator_2));
    let _count = _key_1(_first_1(_byCount));
    return _collect_2(
      _select_2(
        _byCount,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_key_1(_each), _count);
        }, ["each"]),
      ),
      _value_1,
    );
  }, ["self", "comparator/2"]),
], [
  ["commonest"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25lc3QoPSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _commonest_2(_self, _equalsSign_2);
  }, ["self"]),
], [
  ["counts"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlNdWx0aXNldChzZWxmLCBjb21wYXJhdG9yLzIpLnNvcnRlZEVsZW1lbnRzCgl9",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
], [
  ["counts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudHMoPSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _counts_2(_self, _equalsSign_2);
  }, ["self"]),
], [
  ["multisetIntersection"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6eCB8CgkJCU11bHRpc2V0KHgsIGNvbXBhcmF0b3IvMikKCQl9LnJlZHVjZShpbnRlcnNlY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    return _reduce_2(
      _collect_2(
        _self,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _Multiset_2(_x, _comparator_2);
        }, ["x"]),
      ),
      _intersection_2,
    );
  }, ["self", "comparator/2"]),
]]);
_declareMethodList_3(["String"], "Multiset", [[
  ["counts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmNvdW50cwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _counts_1(_characters_1(_self));
  }, ["self"]),
]]);
