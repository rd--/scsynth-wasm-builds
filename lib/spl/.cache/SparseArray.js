sl.addType(
  false,
  "SparseArray",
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
);

sl.copyTraitMethodsToType(
  "@Object",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Store",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Do",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@At",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "SparseArray",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "SparseArray",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "arrayDepth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rank_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.rank\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "arrayRules",
  ["self"],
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
  "{ :self |\n\t\tlet shape = self.shape;\n\t\tlet answer = [];\n\t\tself.linearIndexMap.withIndexDo { :each :i |\n\t\t\tanswer.add!(\n\t\t\t\tshape.cartesianIndex(i) -> each\n\t\t\t)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "at",
  ["self", "i"],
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
  "{ :self :i |\n\t\tlet shape = self.shape;\n\t\t(shape.size = 1L).if {\n\t\t\tself.atLinear(\n\t\t\t\tself.shape.linearIndex([i])\n\t\t\t)\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\tself.linearIndexMap.keysAndValuesDo { :key :value |\n\t\t\t\tlet c = shape.cartesianIndex(key);\n\t\t\t\t(c[1L] = i).ifTrue {\n\t\t\t\t\tanswer.add!(c.allButFirst -> value)\n\t\t\t\t}\n\t\t\t};\n\t\t\tSparseArray(answer, shape.allButFirst, self.unspecifiedValue)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "atLinear",
  ["self", "linearIndex"],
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
  "{ :self :linearIndex |\n\t\tlet map = self.linearIndexMap;\n\t\tmap.includesKey(linearIndex).if {\n\t\t\tmap.at(\n\t\t\t\tlinearIndex\n\t\t\t)\n\t\t} {\n\t\t\tself.unspecifiedValue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "atPath",
  ["self", "cartesianIndex"],
  sl.annotateFunction(function (_self, _cartesianIndex) {
    /* Statements */
    return _atLinear_2(_self, _linearIndex_2(_shape_1(_self), _cartesianIndex));
  }, ["self", "cartesianIndex"]),
  "{ :self :cartesianIndex |\n\t\tself.atLinear(\n\t\t\tself.shape.linearIndex(cartesianIndex)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _SparseArray_3(
      _collect_2(_linearIndexMap_1(_self), _aBlock_1),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tSparseArray(\n\t\t\tself.linearIndexMap.collect(aBlock/1),\n\t\t\tself.shape,\n\t\t\tself.unspecifiedValue\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "deepIndices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shapeIndices_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.shapeIndices\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "depth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_rank_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.rank + 1L\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "dimensions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shape_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.shape\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(_linearIndexMap_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.linearIndexMap.do(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "indices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "indices");
  }, ["self"]),
  "{ :self |\n\t\tself.shouldNotImplement('indices')\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "isMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_rank_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.rank = 2L\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "linearIndices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keys_1(_linearIndexMap_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.linearIndexMap.keys\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "matrixPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrixPlot_1(_normalArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.normalArray.matrixPlot\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "nonZeroPositions",
  ["self"],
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
  "{ :self |\n\t\tlet rho = self.shape;\n\t\tself.linearIndexMap.keys.collect { :each |\n\t\t\trho.cartesianIndex(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "nonZeroValues",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_linearIndexMap_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.linearIndexMap.values\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "normalArray",
  ["self"],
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
  "{ :self |\n\t\tlet map = self.linearIndexMap;\n\t\tlet zero = self.unspecifiedValue;\n\t\tself.shape.iota.deepCollect { :each |\n\t\t\tlet index = each;\n\t\t\tmap.includesKey(index).if {\n\t\t\t\tmap.at(index)\n\t\t\t} {\n\t\t\t\tzero\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "rank",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.size\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "ravel",
  ["self"],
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
  "{ :self |\n\t\tlet n = self.shape.product;\n\t\t1L.to(n).collect { :i |\n\t\t\tself.atLinear(i)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_shape_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.shape.first\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "specifiedElementCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_linearIndexMap_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.linearIndexMap.size\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("SparseArray(%, %, %)", [
      _arrayRules_1(_self),
      _shape_1(_self),
      _unspecifiedValue_1(_self),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t'SparseArray(%, %, %)'.format(\n\t\t\t[\n\t\t\t\tself.arrayRules,\n\t\t\t\tself.shape,\n\t\t\t\tself.unspecifiedValue\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "withCollect",
  ["self", "other", "aBlock/2"],
  sl.annotateFunction(function (_self, _other, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _other, _aBlock_2",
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
                _aBlock_2(_atLinear_2(_self, _i), _atLinear_2(_other, _i)),
              );
            }, ["i"]),
          ),
          _shape,
          _unspecifiedValue_1(_self),
        );
      }, []),
    );
  }, ["self", "other", "aBlock/2"]),
  "{ :self :other :aBlock/2 |\n\t\t(\n\t\t\tself.rank != other.rank | {\n\t\t\t\tself.unspecifiedValue != other.unspecifiedValue\n\t\t\t}\n\t\t).if {\n\t\t\tself.error('collect: unequal rank or unspecified value')\n\t\t} {\n\t\t\tlet shape = self.shape.max(other.shape);\n\t\t\tlet linearIndices = (self.linearIndices ++ other.linearIndices).nub.sort;\n\t\t\tSparseArray(\n\t\t\t\tlinearIndices.collect { :i |\n\t\t\t\t\ti -> aBlock(self.atLinear(i), other.atLinear(i))\n\t\t\t\t},\n\t\t\t\tshape,\n\t\t\t\tself.unspecifiedValue\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SparseArray",
  "SparseArray",
  "withDeepIndexDo",
  ["self", "elementAndIndexBlock/2"],
  sl.annotateFunction(function (_self, _elementAndIndexBlock_2) {
    sl.splArityCheck(
      _elementAndIndexBlock_2,
      2,
      "Block definition: _self, _elementAndIndexBlock_2",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _linearIndexMap_1(_self),
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _elementAndIndexBlock_2(
          _cartesianIndex_2(_shape_1(_self), _key),
          _value,
        );
      }, ["key", "value"]),
    );
  }, ["self", "elementAndIndexBlock/2"]),
  "{ :self :elementAndIndexBlock/2 |\n\t\tself.linearIndexMap.keysAndValuesDo { :key :value |\n\t\t\telementAndIndexBlock(\n\t\t\t\tself.shape.cartesianIndex(key),\n\t\t\t\tvalue\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "SparseArray",
  "SparseArray",
  ["self", "shape", "unspecifiedValue"],
  sl.annotateFunction(function (_self, _shape, _unspecifiedValue) {
    /* Statements */
    return _initializeSlots_4(
      _newSparseArray_0(),
      _self,
      _shape,
      _unspecifiedValue,
    );
  }, ["self", "shape", "unspecifiedValue"]),
  "{ :self :shape :unspecifiedValue |\n\t\tnewSparseArray().initializeSlots(\n\t\t\tself,\n\t\t\tshape,\n\t\t\tunspecifiedValue\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "SparseArray",
  ["self", "shape", "unspecifiedValue"],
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
  "{ :self :shape :unspecifiedValue |\n\t\tlet map = Map();\n\t\tself.do { :each |\n\t\t\tlet index = each.key;\n\t\t\tlet linearIndex = index.isNumber.if {\n\t\t\t\tindex\n\t\t\t} {\n\t\t\t\tshape.linearIndex(index)\n\t\t\t};\n\t\t\tmap.put!(\n\t\t\t\tlinearIndex,\n\t\t\t\teach.value\n\t\t\t)\n\t\t};\n\t\tSparseArray(map, shape, unspecifiedValue)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "SparseArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _shape = _L_1(_max_1(_collect_2(_self, _key_1)));
    return _SparseArray_3(_self, _shape, 0n);
  }, ["self"]),
  "{ :self |\n\t\tlet shape = self.collect(key/1).max.L;\n\t\tSparseArray(self, shape, 0L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "arrayToSparseArray",
  ["self", "unspecifiedValue"],
  sl.annotateFunction(function (_self, _unspecifiedValue) {
    /* Statements */
    return _SparseArray_3(
      _arrayRules_2(_self, _unspecifiedValue),
      _shape_1(_self),
      _unspecifiedValue,
    );
  }, ["self", "unspecifiedValue"]),
  "{ :self :unspecifiedValue |\n\t\tSparseArray(\n\t\t\tself.arrayRules(unspecifiedValue),\n\t\t\tself.shape,\n\t\t\tunspecifiedValue\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "booleanSparseArray",
  ["indices", "shape", "zeroOne"],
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
          return _hyphenMinusGreaterThanSign_2(_IntegerList_1(_i), _b);
        }, ["i"]),
      ),
      _shape,
      _a,
    );
  }, ["indices", "shape", "zeroOne"]),
  "{ :indices :shape :zeroOne |\n\t\tlet [a, b] = zeroOne;\n\t\tSparseArray(\n\t\t\tindices.collect { :i |\n\t\t\t\tIntegerList(i) -> b\n\t\t\t},\n\t\t\tshape,\n\t\t\ta\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "booleanSparseArray",
  ["indices", "shape"],
  sl.annotateFunction(function (_indices, _shape) {
    /* Statements */
    return _booleanSparseArray_3(_indices, _shape, [0n, 1n]);
  }, ["indices", "shape"]),
  "{ :indices :shape |\n\t\tbooleanSparseArray(indices, shape, [0L 1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SparseArray",
  "sparseIdentityMatrix",
  ["self"],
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
  "{ :self |\n\t\tlet [m, n] = self;\n\t\tlet k = m.min(n);\n\t\tSparseArray(\n\t\t\t1L.to(k).collect { :i |\n\t\t\t\t[i i] -> 1L\n\t\t\t},\n\t\t\t[m n],\n\t\t\t0L\n\t\t)\n\t}",
);
