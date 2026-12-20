_declareType_6(
  "NumericArray",
  false,
  "NumericArray",
  [
    "@Object",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  ["array", "shape", "storageType"],
  null,
);
_declareMethodList_3(["NumericArray"], "NumericArray", [[
  ["arrayDepth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5zaXplCgl9",
  function (_self) {
    return _size_1(_shape_1(_self));
  },
], [
  ["atIfAbsent"],
  ["self", "i", "ifAbsent/0"],
  "eyA6c2VsZiA6aSA6aWZBYnNlbnQvMCB8CgkJKHNlbGYucmFuayA9IDEpLmlmIHsKCQkJc2VsZi5hcnJheS5hdElmQWJzZW50KGksIGlmQWJzZW50LzApCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ051bWVyaWNBcnJheT4+YXRJZkFic2VudDogcmFuayBub3Qgb25lJykKCQl9Cgl9",
  function (_self, _i, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _i, _ifAbsent_0",
    );

    return _if_3(_equalsSign_2(_rank_1(_self), 1n), function () {
      return _atIfAbsent_3(_array_1(_self), _i, _ifAbsent_0);
    }, function () {
      return _error_2(_self, "NumericArray>>atIfAbsent: rank not one");
    });
  },
], [
  ["atLinear"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXJyYXkuYXQoaW5kZXgpCgl9",
  function (_self, _index) {
    return _at_2(_array_1(_self), _index);
  },
], [
  ["atPath"],
  ["self", "cartesianIndex"],
  "eyA6c2VsZiA6Y2FydGVzaWFuSW5kZXggfAoJCXNlbGYuYXJyYXkuYXQoCgkJCXNlbGYuc2hhcGUubGluZWFySW5kZXgoY2FydGVzaWFuSW5kZXgpCgkJKQoJfQ==",
  function (_self, _cartesianIndex) {
    return _at_2(
      _array_1(_self),
      _linearIndex_2(_shape_1(_self), _cartesianIndex),
    );
  },
], [
  ["atPathPutInPlace"],
  ["self", "cartesianIndex", "x"],
  "eyA6c2VsZiA6Y2FydGVzaWFuSW5kZXggOnggfAoJCXNlbGYuYXJyYXkucHV0ISgKCQkJc2VsZi5zaGFwZS5saW5lYXJJbmRleChjYXJ0ZXNpYW5JbmRleCksCgkJCXgKCQkpCgl9",
  function (_self, _cartesianIndex, _x) {
    return _putInPlace_3(
      _array_1(_self),
      _linearIndex_2(_shape_1(_self), _cartesianIndex),
      _x,
    );
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCU51bWVyaWNBcnJheSgKCQkJc2VsZi5hcnJheS5jb2xsZWN0KGFGdW5jdGlvbi8xKSwKCQkJc2VsZi5zaGFwZQoJCSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _NumericArray_2(
      _collect_2(_array_1(_self), _aFunction_1),
      _shape_1(_self),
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
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rICsgMQoJfQ==",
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
  ["dimensions"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnNoYXBlLnRha2UoYW5JbnRlZ2VyKQoJfQ==",
  function (_self, _anInteger) {
    return _take_2(_shape_1(_self), _anInteger);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXJyYXkuZG8oYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_array_1(_self), _aFunction_1);
  },
], [
  ["elementType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknRmxvYXQnCgl9",
  function (_unused) {
    return "Float";
  },
], [
  ["isArray"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isCommensurate"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYuc2hhcGUgPSBvdGhlci5zaGFwZSAmIHsKCQkJc2VsZi5zdG9yYWdlVHlwZSA9IG90aGVyLnN0b3JhZ2VUeXBlCgkJfQoJfQ==",
  function (_self, _other) {
    return _ampersand_2(
      _equalsSign_2(_shape_1(_self), _shape_1(_other)),
      function () {
        return _equalsSign_2(_storageType_1(_self), _storageType_1(_other));
      },
    );
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc051bWVyaWNBcnJheSAmIHsKCQkJKHNlbGYuc2hhcGUgPSBhbk9iamVjdC5zaGFwZSkgJiB7CgkJCQkoc2VsZi5zdG9yYWdlVHlwZSA9IGFuT2JqZWN0LnN0b3JhZ2VUeXBlKSAmIHsKCQkJCQlhRnVuY3Rpb24oc2VsZi5hcnJheSwgYW5PYmplY3QuYXJyYXkpCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isNumericArray_1(_anObject), function () {
      return _ampersand_2(
        _equalsSign_2(_shape_1(_self), _shape_1(_anObject)),
        function () {
          return _ampersand_2(
            _equalsSign_2(_storageType_1(_self), _storageType_1(_anObject)),
            function () {
              return _aFunction_2(_array_1(_self), _array_1(_anObject));
            },
          );
        },
      );
    });
  },
], [
  ["isMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5rID0gMgoJfQ==",
  function (_self) {
    return _equalsSign_2(_rank_1(_self), 2n);
  },
], [
  ["isSquareMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFuayA9IDIpICYgewoJCQlsZXQgW24sIG1dID0gc2VsZi5zaGFwZTsKCQkJbiA9IG0KCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_equalsSign_2(_rank_1(_self), 2n), function () {
      let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
      let _n = _at_2(__SplVar1, 1n);
      let _m = _at_2(__SplVar1, 2n);
      return _equalsSign_2(_n, _m);
    });
  },
], [
  ["linearIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcnJheS5rZXlzCgl9",
  function (_self) {
    return _keys_1(_array_1(_self));
  },
], [
  ["matrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3JtYWxBcnJheS5tYXRyaXhQbG90Cgl9",
  function (_self) {
    return _matrixPlot_1(_normalArray_1(_self));
  },
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdChzZWxmLmFycmF5KS5yZXNoYXBlKHNlbGYuc2hhcGUpCgl9",
  function (_self) {
    return _reshape_2(_List_1(_array_1(_self)), _shape_1(_self));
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
  "eyA6c2VsZiB8CgkJTGlzdChzZWxmLmFycmF5KQoJfQ==",
  function (_self) {
    return _List_1(_array_1(_self));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaGFwZS5maXJzdAoJfQ==",
  function (_self) {
    return _first_1(_shape_1(_self));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzT21pdHRpbmcoWydzdG9yYWdlVHlwZSddKQoJfQ==",
  function (_self) {
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["storageType"]);
  },
], [
  ["transpose"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCQlsZXQgYyA9IHNlbGYuYXJyYXk7CgkJCWxldCBhID0gYy5uZXcobSAqIG4pOwoJCQlsZXQgayA9IDE7CgkJCTEudG9EbyhuKSB7IDppIHwKCQkJCTEudG9EbyhtKSB7IDpqIHwKCQkJCQlhW2tdIDo9IGNbKChqIC0gMSkgKiBuKSArIGldOwoJCQkJCWsgOj0gayArIDEKCQkJCX0KCQkJfTsKCQkJTnVtZXJpY0FycmF5KGEsIFtuLCBtXSkKCQl9IHsKCQkJc2VsZi5lcnJvcignTnVtZXJpY0FycmF5Pj50cmFuc3Bvc2U6IG5vdCBtYXRyaXgnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isMatrix_1(_self), function () {
      let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
      let _m = _at_2(__SplVar2, 1n);
      let _n = _at_2(__SplVar2, 2n);
      let _c = _array_1(_self);
      let _a = _new_2(_c, _asterisk_2(_m, _n));
      let _k = 1n;
      _toDo_3(1n, _n, function (_i) {
        return _toDo_3(1n, _m, function (_j) {
          _putInPlace_3(
            _a,
            _k,
            _at_2(_c, _plusSign_2(_asterisk_2(_hyphenMinus_2(_j, 1n), _n), _i)),
          );
          return _k = _plusSign_2(_k, 1n);
        });
      });
      return _NumericArray_2(_a, [_n, _m]);
    }, function () {
      return _error_2(_self, "NumericArray>>transpose: not matrix");
    });
  },
], [
  ["transposeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFuayA9IDIpLmlmIHsKCQkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJCShuID0gbSkuaWYgewoJCQkJMS50b0RvKG4pIHsgOmkgfAoJCQkJCShpICsgMSkudG9EbyhuKSB7IDpqIHwKCQkJCQkJbGV0IHggPSBzZWxmLmF0UGF0aChbaSwgal0pOwoJCQkJCQlsZXQgeSA9IHNlbGYuYXRQYXRoKFtqLCBpXSk7CgkJCQkJCXNlbGYuYXRQYXRoUHV0IShbaSwgal0sIHkpOwoJCQkJCQlzZWxmLmF0UGF0aFB1dCEoW2osIGldLCB4KQoJCQkJCX0KCQkJCX0KCQkJfXsKCQkJCWxldCBjID0gc2VsZi5hcnJheTsKCQkJCWxldCBrID0gbSAqIG47CgkJCQlsZXQgdmlzaXRlZCA9IEJpdFNldChrKTsKCQkJCWxldCBjeWNsZSA9IDA7CgkJCQl7CgkJCQkJY3ljbGUgOj0gY3ljbGUgKyAxOwoJCQkJCWN5Y2xlICE9IGsKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkodmlzaXRlZFtjeWNsZV0gPSAwKS5pZlRydWUgewoJCQkJCQlsZXQgYSA9IGN5Y2xlOwoJCQkJCQl7CgkJCQkJCQlhIDo9IChhID0gKGsgLSAxKSkuaWYgewoJCQkJCQkJCWsgLSAxCgkJCQkJCQl9IHsKCQkJCQkJCQkoYSAqIG0pICUgKGsgLSAxKQoJCQkJCQkJfTsKCQkJCQkJCWMuc3dhcFdpdGghKGEgKyAxLCBjeWNsZSArIDEpOwoJCQkJCQkJdmlzaXRlZFthXSA6PSAxCgkJCQkJCX0uZG9XaGlsZVRydWUgewoJCQkJCQkJYSAhPSBjeWNsZQoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCXNlbGYuc2hhcGUucmV2ZXJzZSEKCQkJfQoJCX0gewoJCQlzZWxmLmVycm9yKCdOdW1lcmljQXJyYXk+PnRyYW5zcG9zZSE6IG5vdCBtYXRyaXgnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_rank_1(_self), 2n), function () {
      let __SplVar3 = _assertIsOfSize_2(_shape_1(_self), 2n);
      let _m = _at_2(__SplVar3, 1n);
      let _n = _at_2(__SplVar3, 2n);
      return _if_3(_equalsSign_2(_n, _m), function () {
        return _toDo_3(1n, _n, function (_i) {
          return _toDo_3(_plusSign_2(_i, 1n), _n, function (_j) {
            let _x = _atPath_2(_self, [_i, _j]);
            let _y = _atPath_2(_self, [_j, _i]);
            _atPathPutInPlace_3(_self, [_i, _j], _y);
            return _atPathPutInPlace_3(_self, [_j, _i], _x);
          });
        });
      }, function () {
        let _c = _array_1(_self);
        let _k = _asterisk_2(_m, _n);
        let _visited = _BitSet_1(_k);
        let _cycle = 0n;
        _whileTrue_2(function () {
          _cycle = _plusSign_2(_cycle, 1n);
          return _exclamationMarkEqualsSign_2(_cycle, _k);
        }, function () {
          return _ifTrue_2(
            _equalsSign_2(_at_2(_visited, _cycle), 0n),
            function () {
              let _a = _cycle;
              return _doWhileTrue_2(function () {
                _a = _if_3(
                  _equalsSign_2(_a, _hyphenMinus_2(_k, 1n)),
                  function () {
                    return _hyphenMinus_2(_k, 1n);
                  },
                  function () {
                    return _percentSign_2(
                      _asterisk_2(_a, _m),
                      _hyphenMinus_2(_k, 1n),
                    );
                  },
                );
                _swapWithInPlace_3(
                  _c,
                  _plusSign_2(_a, 1n),
                  _plusSign_2(_cycle, 1n),
                );
                return _putInPlace_3(_visited, _a, 1n);
              }, function () {
                return _exclamationMarkEqualsSign_2(_a, _cycle);
              });
            },
          );
        });
        return _reverseInPlace_1(_shape_1(_self));
      });
    }, function () {
      return _error_2(_self, "NumericArray>>transpose!: not matrix");
    });
  },
], [
  ["withCollect"],
  ["self", "other", "aFunction/2"],
  "eyA6c2VsZiA6b3RoZXIgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzQ29tbWVuc3VyYXRlKG90aGVyKS5pZiB7CgkJCU51bWVyaWNBcnJheSgKCQkJCXNlbGYuYXJyYXkud2l0aENvbGxlY3Qob3RoZXIuYXJyYXksIGFGdW5jdGlvbi8yKSwKCQkJCXNlbGYuc2hhcGUKCQkJKQoJCX0gewoJCQlzZWxmLmVycm9yKCdOdW1lcmljQXJyYXk+PndpdGhDb2xsZWN0OiB1bmVxdWFsIHNoYXBlIG9yIHN0b3JhZ2UgdHlwZScpCgkJfQoJfQ==",
  function (_self, _other, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _other, _aFunction_2",
    );

    return _if_3(_isCommensurate_2(_self, _other), function () {
      return _NumericArray_2(
        _withCollect_3(_array_1(_self), _array_1(_other), _aFunction_2),
        _shape_1(_self),
      );
    }, function () {
      return _error_2(
        _self,
        "NumericArray>>withCollect: unequal shape or storage type",
      );
    });
  },
]]);
_declareMethodList_3(["List", "Range"], "NumericArray", [[
  ["NumericArray"],
  ["self", "storageType"],
  "eyA6c2VsZiA6c3RvcmFnZVR5cGUgfAoJCWxldCBhcnJheSA9IHN0b3JhZ2VUeXBlLmNhc2VPZigKCQkJWwoJCQkJJ0J5dGUnIC0+IHsgc2VsZi5yYXZlbC5CeXRlQXJyYXkgfSwKCQkJCSdGbG9hdDMyJyAtPiB7IHNlbGYucmF2ZWwuRmxvYXQzMkFycmF5IH0sCgkJCQknRmxvYXQ2NCcgLT4geyBzZWxmLnJhdmVsLkZsb2F0NjRBcnJheSB9CgkJCV0KCQkpOwoJCU51bWVyaWNBcnJheShhcnJheSwgc2VsZi5zaGFwZSkKCX0=",
  function (_self, _storageType) {
    let _array = _caseOf_2(_storageType, [
      _hyphenMinusGreaterThanSign_2("Byte", function () {
        return _ByteArray_1(_ravel_1(_self));
      }),
      _hyphenMinusGreaterThanSign_2("Float32", function () {
        return _Float32Array_1(_ravel_1(_self));
      }),
      _hyphenMinusGreaterThanSign_2("Float64", function () {
        return _Float64Array_1(_ravel_1(_self));
      }),
    ]);
    return _NumericArray_2(_array, _shape_1(_self));
  },
], [
  ["NumericArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJTnVtZXJpY0FycmF5KHNlbGYsICdGbG9hdDY0JykKCX0=",
  function (_self) {
    return _NumericArray_2(_self, "Float64");
  },
]]);
_declareMethodList_3(
  ["ByteArray", "Float32Array", "Float64Array"],
  "NumericArray",
  [[
    ["NumericArray"],
    ["self", "shape"],
    "eyA6c2VsZiA6c2hhcGUgfAoJCW5ld051bWVyaWNBcnJheSgpLmluaXRpYWxpemVTbG90cygKCQkJc2VsZiwKCQkJc2hhcGUsCgkJCXNlbGYuc3RvcmFnZVR5cGUKCQkpCgl9",
    function (_self, _shape) {
      return _initializeSlots_4(
        _newNumericArray_0(),
        _self,
        _shape,
        _storageType_1(_self),
      );
    },
  ]],
);
