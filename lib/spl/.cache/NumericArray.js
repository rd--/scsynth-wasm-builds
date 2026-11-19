sl.addType(
  false,
  "NumericArray",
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
);

sl.copyTraitMethodsToType(
  "@Object",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Store",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Do",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@At",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Put",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "NumericArray",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "NumericArray",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "arrayDepth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.size\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "atIfAbsent",
  ["self", "i", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _i, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _i, _ifAbsent_0",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_rank_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _atIfAbsent_3(_array_1(_self), _i, _ifAbsent_0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "NumericArray>>atIfAbsent: rank not one");
      }, []),
    );
  }, ["self", "i", "ifAbsent/0"]),
  "{ :self :i :ifAbsent/0 |\n\t\t(self.rank = 1).if {\n\t\t\tself.array.atIfAbsent(i, ifAbsent/0)\n\t\t} {\n\t\t\tself.error('NumericArray>>atIfAbsent: rank not one')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "atLinear",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_array_1(_self), _index);
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.array.at(index)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "atPath",
  ["self", "cartesianIndex"],
  sl.annotateFunction(function (_self, _cartesianIndex) {
    /* Statements */
    return _at_2(
      _array_1(_self),
      _linearIndex_2(_shape_1(_self), _cartesianIndex),
    );
  }, ["self", "cartesianIndex"]),
  "{ :self :cartesianIndex |\n\t\tself.array.at(\n\t\t\tself.shape.linearIndex(cartesianIndex)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "atPathPutInPlace",
  ["self", "cartesianIndex", "x"],
  sl.annotateFunction(function (_self, _cartesianIndex, _x) {
    /* Statements */
    return _putInPlace_3(
      _array_1(_self),
      _linearIndex_2(_shape_1(_self), _cartesianIndex),
      _x,
    );
  }, ["self", "cartesianIndex", "x"]),
  "{ :self :cartesianIndex :x |\n\t\tself.array.put!(\n\t\t\tself.shape.linearIndex(cartesianIndex),\n\t\t\tx\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _NumericArray_2(
      _collect_2(_array_1(_self), _aBlock_1),
      _shape_1(_self),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tNumericArray(\n\t\t\tself.array.collect(aBlock/1),\n\t\t\tself.shape\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "deepIndices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shapeIndices_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.shapeIndices\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "depth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_rank_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.rank + 1\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "dimensions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shape_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.shape\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "dimensions",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _take_2(_shape_1(_self), _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.shape.take(anInteger)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(_array_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.array.do(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "elementType",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Float";
  }, ["unused"]),
  "{ :unused |\n\t\t'Float'\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "isArray",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "isCommensurate",
  ["self", "other"],
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_shape_1(_self), _shape_1(_other)),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_storageType_1(_self), _storageType_1(_other));
      }, []),
    );
  }, ["self", "other"]),
  "{ :self :other |\n\t\tself.shape = other.shape & {\n\t\t\tself.storageType = other.storageType\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isNumericArray_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_shape_1(_self), _shape_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_storageType_1(_self), _storageType_1(_anObject)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aBlock_2(_array_1(_self), _array_1(_anObject));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isNumericArray & {\n\t\t\t(self.shape = anObject.shape) & {\n\t\t\t\t(self.storageType = anObject.storageType) & {\n\t\t\t\t\taBlock(self.array, anObject.array)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "isMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_rank_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.rank = 2\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "isSquareMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_rank_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _n = _at_2(__SplVar1, 1n);
        let _m = _at_2(__SplVar1, 2n);
        return _equalsSign_2(_n, _m);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.rank = 2) & {\n\t\t\tlet [n, m] = self.shape;\n\t\t\tn = m\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "linearIndices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keys_1(_array_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.array.keys\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "matrixPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrixPlot_1(_normalArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.normalArray.matrixPlot\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "normalArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reshape_2(_List_1(_array_1(_self)), _shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tList(self.array).reshape(self.shape)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "rank",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.size\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "ravel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_array_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tList(self.array)\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.first\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["storageType"]);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringAsInitializeSlotsOmitting(['storageType'])\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "transpose",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _m = _at_2(__SplVar2, 1n);
        let _n = _at_2(__SplVar2, 2n);
        let _c = _array_1(_self);
        let _a = _new_2(_c, _asterisk_2(_m, _n));
        let _k = 1n;
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_j) {
                /* Statements */
                _putInPlace_3(
                  _a,
                  _k,
                  _at_2(
                    _c,
                    _plusSign_2(_asterisk_2(_hyphenMinus_2(_j, 1n), _n), _i),
                  ),
                );
                return _k = _plusSign_2(_k, 1n);
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _NumericArray_2(_a, [_n, _m]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "NumericArray>>transpose: not matrix");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isMatrix.if {\n\t\t\tlet [m, n] = self.shape;\n\t\t\tlet c = self.array;\n\t\t\tlet a = c.new(m * n);\n\t\t\tlet k = 1;\n\t\t\t1.toDo(n) { :i |\n\t\t\t\t1.toDo(m) { :j |\n\t\t\t\t\ta[k] := c[((j - 1) * n) + i];\n\t\t\t\t\tk := k + 1\n\t\t\t\t}\n\t\t\t};\n\t\t\tNumericArray(a, [n, m])\n\t\t} {\n\t\t\tself.error('NumericArray>>transpose: not matrix')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "transposeInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_rank_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _m = _at_2(__SplVar3, 1n);
        let _n = _at_2(__SplVar3, 2n);
        return _if_3(
          _equalsSign_2(_n, _m),
          sl.annotateFunction(function () {
            /* Statements */
            return _toDo_3(
              1n,
              _n,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _toDo_3(
                  _plusSign_2(_i, 1n),
                  _n,
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    let _x = _atPath_2(_self, [_i, _j]);
                    let _y = _atPath_2(_self, [_j, _i]);
                    _atPathPutInPlace_3(_self, [_i, _j], _y);
                    return _atPathPutInPlace_3(_self, [_j, _i], _x);
                  }, ["j"]),
                );
              }, ["i"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _array_1(_self);
            let _k = _asterisk_2(_m, _n);
            let _visited = _BitSet_1(_k);
            let _cycle = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                _cycle = _plusSign_2(_cycle, 1n);
                return _exclamationMarkEqualsSign_2(_cycle, _k);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_visited, _cycle), 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _a = _cycle;
                    return _doWhileTrue_2(
                      sl.annotateFunction(function () {
                        /* Statements */
                        _a = _if_3(
                          _equalsSign_2(_a, _hyphenMinus_2(_k, 1n)),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _hyphenMinus_2(_k, 1n);
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _percentSign_2(
                              _asterisk_2(_a, _m),
                              _hyphenMinus_2(_k, 1n),
                            );
                          }, []),
                        );
                        _swapWithInPlace_3(
                          _c,
                          _plusSign_2(_a, 1n),
                          _plusSign_2(_cycle, 1n),
                        );
                        return _putInPlace_3(_visited, _a, 1n);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _exclamationMarkEqualsSign_2(_a, _cycle);
                      }, []),
                    );
                  }, []),
                );
              }, []),
            );
            return _reverseInPlace_1(_shape_1(_self));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "NumericArray>>transpose!: not matrix");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.rank = 2).if {\n\t\t\tlet [m, n] = self.shape;\n\t\t\t(n = m).if {\n\t\t\t\t1.toDo(n) { :i |\n\t\t\t\t\t(i + 1).toDo(n) { :j |\n\t\t\t\t\t\tlet x = self.atPath([i, j]);\n\t\t\t\t\t\tlet y = self.atPath([j, i]);\n\t\t\t\t\t\tself.atPathPut!([i, j], y);\n\t\t\t\t\t\tself.atPathPut!([j, i], x)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}{\n\t\t\t\tlet c = self.array;\n\t\t\t\tlet k = m * n;\n\t\t\t\tlet visited = BitSet(k);\n\t\t\t\tlet cycle = 0;\n\t\t\t\t{\n\t\t\t\t\tcycle := cycle + 1;\n\t\t\t\t\tcycle != k\n\t\t\t\t}.whileTrue {\n\t\t\t\t\t(visited[cycle] = 0).ifTrue {\n\t\t\t\t\t\tlet a = cycle;\n\t\t\t\t\t\t{\n\t\t\t\t\t\t\ta := (a = (k - 1)).if {\n\t\t\t\t\t\t\t\tk - 1\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t(a * m) % (k - 1)\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\tc.swapWith!(a + 1, cycle + 1);\n\t\t\t\t\t\t\tvisited[a] := 1\n\t\t\t\t\t\t}.doWhileTrue {\n\t\t\t\t\t\t\ta != cycle\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tself.shape.reverse!\n\t\t\t}\n\t\t} {\n\t\t\tself.error('NumericArray>>transpose!: not matrix')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "NumericArray",
  "NumericArray",
  "withCollect",
  ["self", "other", "aBlock/2"],
  sl.annotateFunction(function (_self, _other, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _other, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isCommensurate_2(_self, _other),
      sl.annotateFunction(function () {
        /* Statements */
        return _NumericArray_2(
          _withCollect_3(_array_1(_self), _array_1(_other), _aBlock_2),
          _shape_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "NumericArray>>withCollect: unequal shape or storage type",
        );
      }, []),
    );
  }, ["self", "other", "aBlock/2"]),
  "{ :self :other :aBlock/2 |\n\t\tself.isCommensurate(other).if {\n\t\t\tNumericArray(\n\t\t\t\tself.array.withCollect(other.array, aBlock/2),\n\t\t\t\tself.shape\n\t\t\t)\n\t\t} {\n\t\t\tself.error('NumericArray>>withCollect: unequal shape or storage type')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "NumericArray",
  "NumericArray",
  ["self", "storageType"],
  sl.annotateFunction(function (_self, _storageType) {
    /* Statements */
    let _array = _caseOf_2(_storageType, [
      _hyphenMinusGreaterThanSign_2(
        "Byte",
        sl.annotateFunction(function () {
          /* Statements */
          return _ByteArray_1(_ravel_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Float32",
        sl.annotateFunction(function () {
          /* Statements */
          return _Float32Array_1(_ravel_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Float64",
        sl.annotateFunction(function () {
          /* Statements */
          return _Float64Array_1(_ravel_1(_self));
        }, []),
      ),
    ]);
    return _NumericArray_2(_array, _shape_1(_self));
  }, ["self", "storageType"]),
  "{ :self :storageType |\n\t\tlet array = storageType.caseOf(\n\t\t\t[\n\t\t\t\t'Byte' -> { self.ravel.ByteArray },\n\t\t\t\t'Float32' -> { self.ravel.Float32Array },\n\t\t\t\t'Float64' -> { self.ravel.Float64Array }\n\t\t\t]\n\t\t);\n\t\tNumericArray(array, self.shape)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "NumericArray",
  "NumericArray",
  ["self", "storageType"],
  sl.annotateFunction(function (_self, _storageType) {
    /* Statements */
    let _array = _caseOf_2(_storageType, [
      _hyphenMinusGreaterThanSign_2(
        "Byte",
        sl.annotateFunction(function () {
          /* Statements */
          return _ByteArray_1(_ravel_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Float32",
        sl.annotateFunction(function () {
          /* Statements */
          return _Float32Array_1(_ravel_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Float64",
        sl.annotateFunction(function () {
          /* Statements */
          return _Float64Array_1(_ravel_1(_self));
        }, []),
      ),
    ]);
    return _NumericArray_2(_array, _shape_1(_self));
  }, ["self", "storageType"]),
  "{ :self :storageType |\n\t\tlet array = storageType.caseOf(\n\t\t\t[\n\t\t\t\t'Byte' -> { self.ravel.ByteArray },\n\t\t\t\t'Float32' -> { self.ravel.Float32Array },\n\t\t\t\t'Float64' -> { self.ravel.Float64Array }\n\t\t\t]\n\t\t);\n\t\tNumericArray(array, self.shape)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "NumericArray",
  "NumericArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _NumericArray_2(_self, "Float64");
  }, ["self"]),
  "{ :self |\n\t\tNumericArray(self, 'Float64')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "NumericArray",
  "NumericArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _NumericArray_2(_self, "Float64");
  }, ["self"]),
  "{ :self |\n\t\tNumericArray(self, 'Float64')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "NumericArray",
  "NumericArray",
  ["self", "shape"],
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _initializeSlots_4(
      _newNumericArray_0(),
      _self,
      _shape,
      _storageType_1(_self),
    );
  }, ["self", "shape"]),
  "{ :self :shape |\n\t\tnewNumericArray().initializeSlots(\n\t\t\tself,\n\t\t\tshape,\n\t\t\tself.storageType\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "NumericArray",
  "NumericArray",
  ["self", "shape"],
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _initializeSlots_4(
      _newNumericArray_0(),
      _self,
      _shape,
      _storageType_1(_self),
    );
  }, ["self", "shape"]),
  "{ :self :shape |\n\t\tnewNumericArray().initializeSlots(\n\t\t\tself,\n\t\t\tshape,\n\t\t\tself.storageType\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "NumericArray",
  "NumericArray",
  ["self", "shape"],
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _initializeSlots_4(
      _newNumericArray_0(),
      _self,
      _shape,
      _storageType_1(_self),
    );
  }, ["self", "shape"]),
  "{ :self :shape |\n\t\tnewNumericArray().initializeSlots(\n\t\t\tself,\n\t\t\tshape,\n\t\t\tself.storageType\n\t\t)\n\t}",
);
