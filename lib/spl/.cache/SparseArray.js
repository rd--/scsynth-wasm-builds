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
  function (_self) {
    return _rank_1(_self);
  },
], [
  ["arrayRules"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5saW5lYXJJbmRleE1hcC53aXRoSW5kZXhEbyB7IDplYWNoIDppIHwKCQkJYW5zd2VyLmFkZCEoCgkJCQlzaGFwZS5jYXJ0ZXNpYW5JbmRleChpKSAtPiBlYWNoCgkJCSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _shape = _shape_1(_self);
    let _answer = [];
    _withIndexDo_2(_linearIndexMap_1(_self), function (_each, _i) {
      return _addInPlace_2(
        _answer,
        _hyphenMinusGreaterThanSign_2(_cartesianIndex_2(_shape, _i), _each),
      );
    });
    return _answer;
  },
], [
  ["at"],
  ["self", "i"],
  "eyA6c2VsZiA6aSB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQkoc2hhcGUuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGYuYXRMaW5lYXIoCgkJCQlzZWxmLnNoYXBlLmxpbmVhckluZGV4KFtpXSkKCQkJKQoJCX0gewoJCQlsZXQgYW5zd2VyID0gW107CgkJCXNlbGYubGluZWFySW5kZXhNYXAua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQkJbGV0IGMgPSBzaGFwZS5jYXJ0ZXNpYW5JbmRleChrZXkpOwoJCQkJKGNbMUxdID0gaSkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShjLmFsbEJ1dEZpcnN0IC0+IHZhbHVlKQoJCQkJfQoJCQl9OwoJCQlTcGFyc2VBcnJheShhbnN3ZXIsIHNoYXBlLmFsbEJ1dEZpcnN0LCBzZWxmLnVuc3BlY2lmaWVkVmFsdWUpCgkJfQoJfQ==",
  function (_self, _i) {
    let _shape = _shape_1(_self);
    return _if_3(_equalsSign_2(_size_1(_shape), 1n), function () {
      return _atLinear_2(_self, _linearIndex_2(_shape_1(_self), [_i]));
    }, function () {
      let _answer = [];
      _keysAndValuesDo_2(_linearIndexMap_1(_self), function (_key, _value) {
        let _c = _cartesianIndex_2(_shape, _key);
        return _ifTrue_2(_equalsSign_2(_at_2(_c, 1n), _i), function () {
          return _addInPlace_2(
            _answer,
            _hyphenMinusGreaterThanSign_2(_allButFirst_1(_c), _value),
          );
        });
      });
      return _SparseArray_3(
        _answer,
        _allButFirst_1(_shape),
        _unspecifiedValue_1(_self),
      );
    });
  },
], [
  ["atLinear"],
  ["self", "linearIndex"],
  "eyA6c2VsZiA6bGluZWFySW5kZXggfAoJCWxldCBtYXAgPSBzZWxmLmxpbmVhckluZGV4TWFwOwoJCW1hcC5pbmNsdWRlc0tleShsaW5lYXJJbmRleCkuaWYgewoJCQltYXAuYXQoCgkJCQlsaW5lYXJJbmRleAoJCQkpCgkJfSB7CgkJCXNlbGYudW5zcGVjaWZpZWRWYWx1ZQoJCX0KCX0=",
  function (_self, _linearIndex) {
    let _map = _linearIndexMap_1(_self);
    return _if_3(_includesKey_2(_map, _linearIndex), function () {
      return _at_2(_map, _linearIndex);
    }, function () {
      return _unspecifiedValue_1(_self);
    });
  },
], [
  ["atPath"],
  ["self", "cartesianIndex"],
  "eyA6c2VsZiA6Y2FydGVzaWFuSW5kZXggfAoJCXNlbGYuYXRMaW5lYXIoCgkJCXNlbGYuc2hhcGUubGluZWFySW5kZXgoY2FydGVzaWFuSW5kZXgpCgkJKQoJfQ==",
  function (_self, _cartesianIndex) {
    return _atLinear_2(_self, _linearIndex_2(_shape_1(_self), _cartesianIndex));
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVNwYXJzZUFycmF5KAoJCQlzZWxmLmxpbmVhckluZGV4TWFwLmNvbGxlY3QoYUZ1bmN0aW9uLzEpLAoJCQlzZWxmLnNoYXBlLAoJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _SparseArray_3(
      _collect_2(_linearIndexMap_1(_self), _aFunction_1),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    );
  },
], [
  ["deepIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaGFwZUluZGljZXMKCX0=",
  function (_self) {
    return _shapeIndices_1(_shape_1(_self));
  },
], [
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rICsgMUwKCX0=",
  function (_self) {
    return _plusSign_2(_rank_1(_self), 1n);
  },
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZQoJfQ==",
  function (_self) {
    return _shape_1(_self);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubGluZWFySW5kZXhNYXAuZG8oYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_linearIndexMap_1(_self), _aFunction_1);
  },
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ2luZGljZXMnKQoJfQ==",
  function (_self) {
    return _shouldNotImplement_2(_self, "indices");
  },
], [
  ["isMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rID0gMkwKCX0=",
  function (_self) {
    return _equalsSign_2(_rank_1(_self), 2n);
  },
], [
  ["linearIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzCgl9",
  function (_self) {
    return _keys_1(_linearIndexMap_1(_self));
  },
], [
  ["matrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3JtYWxBcnJheS5tYXRyaXhQbG90Cgl9",
  function (_self) {
    return _matrixPlot_1(_normalArray_1(_self));
  },
], [
  ["nonZeroPositions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJobyA9IHNlbGYuc2hhcGU7CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXJoby5jYXJ0ZXNpYW5JbmRleChlYWNoKQoJCX0KCX0=",
  function (_self) {
    let _rho = _shape_1(_self);
    return _collect_2(_keys_1(_linearIndexMap_1(_self)), function (_each) {
      return _cartesianIndex_2(_rho, _each);
    });
  },
], [
  ["nonZeroValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC52YWx1ZXMKCX0=",
  function (_self) {
    return _values_1(_linearIndexMap_1(_self));
  },
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hcCA9IHNlbGYubGluZWFySW5kZXhNYXA7CgkJbGV0IHplcm8gPSBzZWxmLnVuc3BlY2lmaWVkVmFsdWU7CgkJc2VsZi5zaGFwZS5pb3RhLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgaW5kZXggPSBlYWNoOwoJCQltYXAuaW5jbHVkZXNLZXkoaW5kZXgpLmlmIHsKCQkJCW1hcC5hdChpbmRleCkKCQkJfSB7CgkJCQl6ZXJvCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _map = _linearIndexMap_1(_self);
    let _zero = _unspecifiedValue_1(_self);
    return _deepCollect_2(_iota_1(_shape_1(_self)), function (_each) {
      let _index = _each;
      return _if_3(_includesKey_2(_map, _index), function () {
        return _at_2(_map, _index);
      }, function () {
        return _zero;
      });
    });
  },
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaXplCgl9",
  function (_self) {
    return _size_1(_shape_1(_self));
  },
], [
  ["ravel"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNoYXBlLnByb2R1Y3Q7CgkJMUwudG8obikuY29sbGVjdCB7IDppIHwKCQkJc2VsZi5hdExpbmVhcihpKQoJCX0KCX0=",
  function (_self) {
    let _n = _product_1(_shape_1(_self));
    return _collect_2(_to_2(1n, _n), function (_i) {
      return _atLinear_2(_self, _i);
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5maXJzdAoJfQ==",
  function (_self) {
    return _first_1(_shape_1(_self));
  },
], [
  ["specifiedElementCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5zaXplCgl9",
  function (_self) {
    return _size_1(_linearIndexMap_1(_self));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1NwYXJzZUFycmF5KCUsICUsICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuYXJyYXlSdWxlcywKCQkJCXNlbGYuc2hhcGUsCgkJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkJXQoJCSkKCX0=",
  function (_self) {
    return _format_2("SparseArray(%, %, %)", [
      _arrayRules_1(_self),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    ]);
  },
], [
  ["withCollect"],
  ["self", "other", "aFunction/2"],
  "eyA6c2VsZiA6b3RoZXIgOmFGdW5jdGlvbi8yIHwKCQkoCgkJCXNlbGYucmFuayAhPSBvdGhlci5yYW5rIHwgewoJCQkJc2VsZi51bnNwZWNpZmllZFZhbHVlICE9IG90aGVyLnVuc3BlY2lmaWVkVmFsdWUKCQkJfQoJCSkuaWYgewoJCQlzZWxmLmVycm9yKCdjb2xsZWN0OiB1bmVxdWFsIHJhbmsgb3IgdW5zcGVjaWZpZWQgdmFsdWUnKQoJCX0gewoJCQlsZXQgc2hhcGUgPSBzZWxmLnNoYXBlLm1heChvdGhlci5zaGFwZSk7CgkJCWxldCBsaW5lYXJJbmRpY2VzID0gKHNlbGYubGluZWFySW5kaWNlcyArKyBvdGhlci5saW5lYXJJbmRpY2VzKS5udWIuc29ydDsKCQkJU3BhcnNlQXJyYXkoCgkJCQlsaW5lYXJJbmRpY2VzLmNvbGxlY3QgeyA6aSB8CgkJCQkJaSAtPiBhRnVuY3Rpb24oc2VsZi5hdExpbmVhcihpKSwgb3RoZXIuYXRMaW5lYXIoaSkpCgkJCQl9LAoJCQkJc2hhcGUsCgkJCQlzZWxmLnVuc3BlY2lmaWVkVmFsdWUKCQkJKQoJCX0KCX0=",
  function (_self, _other, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _other, _aFunction_2",
    );

    return _if_3(
      _verticalLine_2(
        _exclamationMarkEqualsSign_2(_rank_1(_self), _rank_1(_other)),
        function () {
          return _exclamationMarkEqualsSign_2(
            _unspecifiedValue_1(_self),
            _unspecifiedValue_1(_other),
          );
        },
      ),
      function () {
        return _error_2(_self, "collect: unequal rank or unspecified value");
      },
      function () {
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
          _collect_2(_linearIndices, function (_i) {
            return _hyphenMinusGreaterThanSign_2(
              _i,
              _aFunction_2(_atLinear_2(_self, _i), _atLinear_2(_other, _i)),
            );
          }),
          _shape,
          _unspecifiedValue_1(_self),
        );
      },
    );
  },
], [
  ["withDeepIndexDo"],
  ["self", "elementAndIndexFunction/2"],
  "eyA6c2VsZiA6ZWxlbWVudEFuZEluZGV4RnVuY3Rpb24vMiB8CgkJc2VsZi5saW5lYXJJbmRleE1hcC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCWVsZW1lbnRBbmRJbmRleEZ1bmN0aW9uKAoJCQkJc2VsZi5zaGFwZS5jYXJ0ZXNpYW5JbmRleChrZXkpLAoJCQkJdmFsdWUKCQkJKQoJCX0KCX0=",
  function (_self, _elementAndIndexFunction_2) {
    sl.splArityCheck(
      _elementAndIndexFunction_2,
      2,
      "Function definition: _self, _elementAndIndexFunction_2",
    );

    return _keysAndValuesDo_2(
      _linearIndexMap_1(_self),
      function (_key, _value) {
        return _elementAndIndexFunction_2(
          _cartesianIndex_2(_shape_1(_self), _key),
          _value,
        );
      },
    );
  },
]]);
_declareMethodList_3(["Map"], "SparseArray", [[
  ["SparseArray"],
  ["self", "shape", "unspecifiedValue"],
  "eyA6c2VsZiA6c2hhcGUgOnVuc3BlY2lmaWVkVmFsdWUgfAoJCXVuY2hlY2tlZFNwYXJzZUFycmF5KAoJCQlzZWxmLAoJCQlzaGFwZSwKCQkJdW5zcGVjaWZpZWRWYWx1ZQoJCSkKCX0=",
  function (_self, _shape, _unspecifiedValue) {
    return _uncheckedSparseArray_3(_self, _shape, _unspecifiedValue);
  },
]]);
_declareMethodList_3(["List"], "SparseArray", [[
  ["SparseArray"],
  ["self", "shape", "unspecifiedValue"],
  "eyA6c2VsZiA6c2hhcGUgOnVuc3BlY2lmaWVkVmFsdWUgfAoJCWxldCBtYXAgPSBNYXAoKTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlsZXQgaW5kZXggPSBlYWNoLmtleTsKCQkJbGV0IGxpbmVhckluZGV4ID0gaW5kZXguaXNOdW1iZXIuaWYgewoJCQkJaW5kZXgKCQkJfSB7CgkJCQlzaGFwZS5saW5lYXJJbmRleChpbmRleCkKCQkJfTsKCQkJbWFwLnB1dCEoCgkJCQlsaW5lYXJJbmRleCwKCQkJCWVhY2gudmFsdWUKCQkJKQoJCX07CgkJU3BhcnNlQXJyYXkobWFwLCBzaGFwZSwgdW5zcGVjaWZpZWRWYWx1ZSkKCX0=",
  function (_self, _shape, _unspecifiedValue) {
    let _map = _Map_0();
    _do_2(_self, function (_each) {
      let _index = _key_1(_each);
      let _linearIndex = _if_3(_isNumber_1(_index), function () {
        return _index;
      }, function () {
        return _linearIndex_2(_shape, _index);
      });
      return _putInPlace_3(_map, _linearIndex, _value_1(_each));
    });
    return _SparseArray_3(_map, _shape, _unspecifiedValue);
  },
], [
  ["SparseArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoYXBlID0gc2VsZi5jb2xsZWN0KGtleS8xKS5tYXguTDsKCQlTcGFyc2VBcnJheShzZWxmLCBzaGFwZSwgMEwpCgl9",
  function (_self) {
    let _shape = _L_1(_max_1(_collect_2(_self, _key_1)));
    return _SparseArray_3(_self, _shape, 0n);
  },
], [
  ["arrayToSparseArray"],
  ["self", "unspecifiedValue"],
  "eyA6c2VsZiA6dW5zcGVjaWZpZWRWYWx1ZSB8CgkJU3BhcnNlQXJyYXkoCgkJCXNlbGYuYXJyYXlSdWxlcyh1bnNwZWNpZmllZFZhbHVlKSwKCQkJc2VsZi5zaGFwZSwKCQkJdW5zcGVjaWZpZWRWYWx1ZQoJCSkKCX0=",
  function (_self, _unspecifiedValue) {
    return _SparseArray_3(
      _arrayRules_2(_self, _unspecifiedValue),
      _shape_1(_self),
      _unspecifiedValue,
    );
  },
], [
  ["booleanSparseArray"],
  ["indices", "shape", "zeroOne"],
  "eyA6aW5kaWNlcyA6c2hhcGUgOnplcm9PbmUgfAoJCWxldCBbYSwgYl0gPSB6ZXJvT25lOwoJCVNwYXJzZUFycmF5KAoJCQlpbmRpY2VzLmNvbGxlY3QgeyA6aSBJbnRlZ2VyVmVjdG9yIHwKCQkJCWkgLT4gYgoJCQl9LAoJCQlzaGFwZSwKCQkJYQoJCSkKCX0=",
  function (_indices, _shape, _zeroOne) {
    let __SplVar1 = _assertIsOfSize_2(_zeroOne, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _SparseArray_3(
      _collect_2(_indices, function (_i) {
        _i = _IntegerVector_1(_i);
        return _hyphenMinusGreaterThanSign_2(_i, _b);
      }),
      _shape,
      _a,
    );
  },
], [
  ["booleanSparseArray"],
  ["indices", "shape"],
  "eyA6aW5kaWNlcyA6c2hhcGUgfAoJCWJvb2xlYW5TcGFyc2VBcnJheShpbmRpY2VzLCBzaGFwZSwgWzBMIDFMXSkKCX0=",
  function (_indices, _shape) {
    return _booleanSparseArray_3(_indices, _shape, [0n, 1n]);
  },
], [
  ["sparseIdentityMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGY7CgkJbGV0IGsgPSBtLm1pbihuKTsKCQlTcGFyc2VBcnJheSgKCQkJMUwudG8oaykuY29sbGVjdCB7IDppIHwKCQkJCVtpIGldIC0+IDFMCgkJCX0sCgkJCVttIG5dLAoJCQkwTAoJCSkKCX0=",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    let _k = _min_2(_m, _n);
    return _SparseArray_3(
      _collect_2(_to_2(1n, _k), function (_i) {
        return _hyphenMinusGreaterThanSign_2([_i, _i], 1n);
      }),
      [_m, _n],
      0n,
    );
  },
]]);
