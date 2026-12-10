_declareType_6(
  "SparseArray",
  false,
  "SparseArray",
  [
    "@Object",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Collection",
    "@Sequence",
  ],
  ["linearIndexMap", "shape", "unspecifiedValue"],
  "Map",
);
_declareMethodList_3(["SparseArray"], "SparseArray", [[
  ["arrayDepth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rank_1(_self);
  }, ["self"]),
], [
  ["arrayRules"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5saW5lYXJJbmRleE1hcC53aXRoSW5kZXhEbyB7IDplYWNoIDppIHwKCQkJYW5zd2VyLmFkZCEoCgkJCQlzaGFwZS5jYXJ0ZXNpYW5JbmRleChpKSAtPiBlYWNoCgkJCSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _shape = _shape_1(_self);
    let _answer = [];
    _withIndexDo_2(
      _linearIndexMap_1(_self),
      sl.annotateFunction(function (_each, _i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_cartesianIndex_2(_shape, _i), _each),
        );
      }, ["each", "i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["at"],
  ["self", "i"],
  "eyA6c2VsZiA6aSB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQkoc2hhcGUuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGYuYXRMaW5lYXIoCgkJCQlzZWxmLnNoYXBlLmxpbmVhckluZGV4KFtpXSkKCQkJKQoJCX0gewoJCQlsZXQgYW5zd2VyID0gW107CgkJCXNlbGYubGluZWFySW5kZXhNYXAua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQkJbGV0IGMgPSBzaGFwZS5jYXJ0ZXNpYW5JbmRleChrZXkpOwoJCQkJKGNbMUxdID0gaSkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShjLmFsbEJ1dEZpcnN0IC0+IHZhbHVlKQoJCQkJfQoJCQl9OwoJCQlTcGFyc2VBcnJheShhbnN3ZXIsIHNoYXBlLmFsbEJ1dEZpcnN0LCBzZWxmLnVuc3BlY2lmaWVkVmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _i) {
    /* Statements */
    let _shape = _shape_1(_self);
    return _if_3(
      _equalsSign_2(_size_1(_shape), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _atLinear_2(_self, _linearIndex_2(_shape_1(_self), [_i]));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _keysAndValuesDo_2(
          _linearIndexMap_1(_self),
          sl.annotateFunction(function (_key, _value) {
            /* Statements */
            let _c = _cartesianIndex_2(_shape, _key);
            return _ifTrue_2(
              _equalsSign_2(_at_2(_c, 1n), _i),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _hyphenMinusGreaterThanSign_2(_allButFirst_1(_c), _value),
                );
              }, []),
            );
          }, ["key", "value"]),
        );
        return _SparseArray_3(
          _answer,
          _allButFirst_1(_shape),
          _unspecifiedValue_1(_self),
        );
      }, []),
    );
  }, ["self", "i"]),
], [
  ["atLinear"],
  ["self", "linearIndex"],
  "eyA6c2VsZiA6bGluZWFySW5kZXggfAoJCWxldCBtYXAgPSBzZWxmLmxpbmVhckluZGV4TWFwOwoJCW1hcC5pbmNsdWRlc0tleShsaW5lYXJJbmRleCkuaWYgewoJCQltYXAuYXQoCgkJCQlsaW5lYXJJbmRleAoJCQkpCgkJfSB7CgkJCXNlbGYudW5zcGVjaWZpZWRWYWx1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _linearIndex) {
    /* Statements */
    let _map = _linearIndexMap_1(_self);
    return _if_3(
      _includesKey_2(_map, _linearIndex),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_map, _linearIndex);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unspecifiedValue_1(_self);
      }, []),
    );
  }, ["self", "linearIndex"]),
], [
  ["atPath"],
  ["self", "cartesianIndex"],
  "eyA6c2VsZiA6Y2FydGVzaWFuSW5kZXggfAoJCXNlbGYuYXRMaW5lYXIoCgkJCXNlbGYuc2hhcGUubGluZWFySW5kZXgoY2FydGVzaWFuSW5kZXgpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _cartesianIndex) {
    /* Statements */
    return _atLinear_2(_self, _linearIndex_2(_shape_1(_self), _cartesianIndex));
  }, ["self", "cartesianIndex"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVNwYXJzZUFycmF5KAoJCQlzZWxmLmxpbmVhckluZGV4TWFwLmNvbGxlY3QoYUZ1bmN0aW9uLzEpLAoJCQlzZWxmLnNoYXBlLAoJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _SparseArray_3(
      _collect_2(_linearIndexMap_1(_self), _aFunction_1),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    );
  }, ["self", "aFunction/1"]),
], [
  ["deepIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaGFwZUluZGljZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shapeIndices_1(_shape_1(_self));
  }, ["self"]),
], [
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rICsgMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_rank_1(_self), 1n);
  }, ["self"]),
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shape_1(_self);
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubGluZWFySW5kZXhNYXAuZG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_linearIndexMap_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ2luZGljZXMnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "indices");
  }, ["self"]),
], [
  ["isMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rID0gMkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_rank_1(_self), 2n);
  }, ["self"]),
], [
  ["linearIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keys_1(_linearIndexMap_1(_self));
  }, ["self"]),
], [
  ["matrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3JtYWxBcnJheS5tYXRyaXhQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrixPlot_1(_normalArray_1(_self));
  }, ["self"]),
], [
  ["nonZeroPositions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJobyA9IHNlbGYuc2hhcGU7CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXJoby5jYXJ0ZXNpYW5JbmRleChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _rho = _shape_1(_self);
    return _collect_2(
      _keys_1(_linearIndexMap_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _cartesianIndex_2(_rho, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["nonZeroValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC52YWx1ZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_linearIndexMap_1(_self));
  }, ["self"]),
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hcCA9IHNlbGYubGluZWFySW5kZXhNYXA7CgkJbGV0IHplcm8gPSBzZWxmLnVuc3BlY2lmaWVkVmFsdWU7CgkJc2VsZi5zaGFwZS5pb3RhLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgaW5kZXggPSBlYWNoOwoJCQltYXAuaW5jbHVkZXNLZXkoaW5kZXgpLmlmIHsKCQkJCW1hcC5hdChpbmRleCkKCQkJfSB7CgkJCQl6ZXJvCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _map = _linearIndexMap_1(_self);
    let _zero = _unspecifiedValue_1(_self);
    return _deepCollect_2(
      _iota_1(_shape_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _index = _each;
        return _if_3(
          _includesKey_2(_map, _index),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_map, _index);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _zero;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_shape_1(_self));
  }, ["self"]),
], [
  ["ravel"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNoYXBlLnByb2R1Y3Q7CgkJMUwudG8obikuY29sbGVjdCB7IDppIHwKCQkJc2VsZi5hdExpbmVhcihpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _product_1(_shape_1(_self));
    return _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _atLinear_2(_self, _i);
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_shape_1(_self));
  }, ["self"]),
], [
  ["specifiedElementCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_linearIndexMap_1(_self));
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1NwYXJzZUFycmF5KCUsICUsICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuYXJyYXlSdWxlcywKCQkJCXNlbGYuc2hhcGUsCgkJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("SparseArray(%, %, %)", [
      _arrayRules_1(_self),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    ]);
  }, ["self"]),
], [
  ["withCollect"],
  ["self", "other", "aFunction/2"],
  "eyA6c2VsZiA6b3RoZXIgOmFGdW5jdGlvbi8yIHwKCQkoCgkJCXNlbGYucmFuayAhPSBvdGhlci5yYW5rIHwgewoJCQkJc2VsZi51bnNwZWNpZmllZFZhbHVlICE9IG90aGVyLnVuc3BlY2lmaWVkVmFsdWUKCQkJfQoJCSkuaWYgewoJCQlzZWxmLmVycm9yKCdjb2xsZWN0OiB1bmVxdWFsIHJhbmsgb3IgdW5zcGVjaWZpZWQgdmFsdWUnKQoJCX0gewoJCQlsZXQgc2hhcGUgPSBzZWxmLnNoYXBlLm1heChvdGhlci5zaGFwZSk7CgkJCWxldCBsaW5lYXJJbmRpY2VzID0gKHNlbGYubGluZWFySW5kaWNlcyArKyBvdGhlci5saW5lYXJJbmRpY2VzKS5udWIuc29ydDsKCQkJU3BhcnNlQXJyYXkoCgkJCQlsaW5lYXJJbmRpY2VzLmNvbGxlY3QgeyA6aSB8CgkJCQkJaSAtPiBhRnVuY3Rpb24oc2VsZi5hdExpbmVhcihpKSwgb3RoZXIuYXRMaW5lYXIoaSkpCgkJCQl9LAoJCQkJc2hhcGUsCgkJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _other, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _other, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _verticalLine_2(
        _exclamationMarkEqualsSign_2(_rank_1(_self), _rank_1(_other)),
        sl.annotateFunction(function () {
          /* Statements */
          return _exclamationMarkEqualsSign_2(
            _unspecifiedValue_1(_self),
            _unspecifiedValue_1(_other),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "collect: unequal rank or unspecified value");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _shape = _max_2(_shape_1(_self), _shape_1(_other));
        let _linearIndices = _sort_1(
          _nub_1(
            _plusSignPlusSign_2(
              _linearIndices_1(_self),
              _linearIndices_1(_other),
            ),
          ),
        );
        return _SparseArray_3(
          _collect_2(
            _linearIndices,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(
                _i,
                _aFunction_2(_atLinear_2(_self, _i), _atLinear_2(_other, _i)),
              );
            }, ["i"]),
          ),
          _shape,
          _unspecifiedValue_1(_self),
        );
      }, []),
    );
  }, ["self", "other", "aFunction/2"]),
], [
  ["withDeepIndexDo"],
  ["self", "elementAndIndexFunction/2"],
  "eyA6c2VsZiA6ZWxlbWVudEFuZEluZGV4RnVuY3Rpb24vMiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCWVsZW1lbnRBbmRJbmRleEZ1bmN0aW9uKAoJCQkJc2VsZi5zaGFwZS5jYXJ0ZXNpYW5JbmRleChrZXkpLAoJCQkJdmFsdWUKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elementAndIndexFunction_2) {
    sl.splArityCheck(
      _elementAndIndexFunction_2,
      2,
      "Function definition: _self, _elementAndIndexFunction_2",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _linearIndexMap_1(_self),
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _elementAndIndexFunction_2(
          _cartesianIndex_2(_shape_1(_self), _key),
          _value,
        );
      }, ["key", "value"]),
    );
  }, ["self", "elementAndIndexFunction/2"]),
]]);
_declareMethodList_3(["Map"], "SparseArray", [[
  ["SparseArray"],
  ["self", "shape", "unspecifiedValue"],
  "eyA6c2VsZiA6c2hhcGUgOnVuc3BlY2lmaWVkVmFsdWUgfAoJCXVuY2hlY2tlZFNwYXJzZUFycmF5KAoJCQlzZWxmLAoJCQlzaGFwZSwKCQkJdW5zcGVjaWZpZWRWYWx1ZQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _shape, _unspecifiedValue) {
    /* Statements */
    return _uncheckedSparseArray_3(_self, _shape, _unspecifiedValue);
  }, ["self", "shape", "unspecifiedValue"]),
]]);
_declareMethodList_3(["List"], "SparseArray", [[
  ["SparseArray"],
  ["self", "shape", "unspecifiedValue"],
  "eyA6c2VsZiA6c2hhcGUgOnVuc3BlY2lmaWVkVmFsdWUgfAoJCWxldCBtYXAgPSBNYXAoKTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlsZXQgaW5kZXggPSBlYWNoLmtleTsKCQkJbGV0IGxpbmVhckluZGV4ID0gaW5kZXguaXNOdW1iZXIuaWYgewoJCQkJaW5kZXgKCQkJfSB7CgkJCQlzaGFwZS5saW5lYXJJbmRleChpbmRleCkKCQkJfTsKCQkJbWFwLnB1dCEoCgkJCQlsaW5lYXJJbmRleCwKCQkJCWVhY2gudmFsdWUKCQkJKQoJCX07CgkJU3BhcnNlQXJyYXkobWFwLCBzaGFwZSwgdW5zcGVjaWZpZWRWYWx1ZSkKCX0=",
  sl.annotateFunction(function (_self, _shape, _unspecifiedValue) {
    /* Statements */
    let _map = _Map_0();
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _index = _key_1(_each);
        let _linearIndex = _if_3(
          _isNumber_1(_index),
          sl.annotateFunction(function () {
            /* Statements */
            return _index;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _linearIndex_2(_shape, _index);
          }, []),
        );
        return _putInPlace_3(_map, _linearIndex, _value_1(_each));
      }, ["each"]),
    );
    return _SparseArray_3(_map, _shape, _unspecifiedValue);
  }, ["self", "shape", "unspecifiedValue"]),
], [
  ["SparseArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5jb2xsZWN0KGtleS8xKS5tYXguTDsKCQlTcGFyc2VBcnJheShzZWxmLCBzaGFwZSwgMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _shape = _L_1(_max_1(_collect_2(_self, _key_1)));
    return _SparseArray_3(_self, _shape, 0n);
  }, ["self"]),
], [
  ["arrayToSparseArray"],
  ["self", "unspecifiedValue"],
  "eyA6c2VsZiA6dW5zcGVjaWZpZWRWYWx1ZSB8CgkJU3BhcnNlQXJyYXkoCgkJCXNlbGYuYXJyYXlSdWxlcyh1bnNwZWNpZmllZFZhbHVlKSwKCQkJc2VsZi5zaGFwZSwKCQkJdW5zcGVjaWZpZWRWYWx1ZQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _unspecifiedValue) {
    /* Statements */
    return _SparseArray_3(
      _arrayRules_2(_self, _unspecifiedValue),
      _shape_1(_self),
      _unspecifiedValue,
    );
  }, ["self", "unspecifiedValue"]),
], [
  ["booleanSparseArray"],
  ["indices", "shape", "zeroOne"],
  "eyA6aW5kaWNlcyA6c2hhcGUgOnplcm9PbmUgfAoJCWxldCBbYSwgYl0gPSB6ZXJvT25lOwoJCVNwYXJzZUFycmF5KAoJCQlpbmRpY2VzLmNvbGxlY3QgeyA6aSBJbnRlZ2VyVmVjdG9yIHwKCQkJCWkgLT4gYgoJCQl9LAoJCQlzaGFwZSwKCQkJYQoJCSkKCX0=",
  sl.annotateFunction(function (_indices, _shape, _zeroOne) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_zeroOne, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _SparseArray_3(
      _collect_2(
        _indices,
        sl.annotateFunction(function (_i) {
          /* Statements */
          _i = _IntegerVector_1(_i);
          return _hyphenMinusGreaterThanSign_2(_i, _b);
        }, ["i"]),
      ),
      _shape,
      _a,
    );
  }, ["indices", "shape", "zeroOne"]),
], [
  ["booleanSparseArray"],
  ["indices", "shape"],
  "eyA6aW5kaWNlcyA6c2hhcGUgfAoJCWJvb2xlYW5TcGFyc2VBcnJheShpbmRpY2VzLCBzaGFwZSwgWzBMIDFMXSkKCX0=",
  sl.annotateFunction(function (_indices, _shape) {
    /* Statements */
    return _booleanSparseArray_3(_indices, _shape, [0n, 1n]);
  }, ["indices", "shape"]),
], [
  ["sparseIdentityMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGY7CgkJbGV0IGsgPSBtLm1pbihuKTsKCQlTcGFyc2VBcnJheSgKCQkJMUwudG8oaykuY29sbGVjdCB7IDppIHwKCQkJCVtpIGldIC0+IDFMCgkJCX0sCgkJCVttIG5dLAoJCQkwTAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    let _k = _min_2(_m, _n);
    return _SparseArray_3(
      _collect_2(
        _to_2(1n, _k),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2([_i, _i], 1n);
        }, ["i"]),
      ),
      [_m, _n],
      0n,
    );
  }, ["self"]),
]]);
