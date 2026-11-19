sl.addType(
  false,
  "Dictionary",
  "EqualityDictionary",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  ["keys", "values", "comparator"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@New",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@At",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Put",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Add",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "Dictionary",
);

sl.copyTraitMethodsToType(
  "@Dictionary",
  "Dictionary",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "atIfAbsent",
  ["self", "key", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    let _index = _indexOfBy_3(_keys_1(_self), _key, _comparator_1(_self));
    return _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_values_1(_self), _index);
      }, []),
    );
  }, ["self", "key", "ifAbsent/0"]),
  "{ :self :key :ifAbsent/0 |\n\t\tlet index = self.keys.indexOfBy(key, self.comparator);\n\t\t(index = 0).if {\n\t\t\tifAbsent()\n\t\t} {\n\t\t\tself.values[index]\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "keysAndValuesDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _keys = _keys_1(_self);
    let _values = _values_1(_self);
    let _size = _size_1(_keys);
    return _toDo_3(
      1n,
      _size,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_2(_at_2(_keys, _index), _at_2(_values, _index));
      }, ["index"]),
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet keys = self.keys;\n\t\tlet values = self.values;\n\t\tlet size = keys.size;\n\t\t1.toDo(size) { :index |\n\t\t\taBlock(keys[index], values[index])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _keysMutateInPlace_2(_self, _copy_1(_keys_1(_self)));
    return _valuesMutateInPlace_2(_self, _copy_1(_values_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.keys := self.keys.copy;\n\t\tself.values := self.values.copy\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "putInPlace",
  ["self", "key", "value"],
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    let _index = _indexOfBy_3(_keys_1(_self), _key, _comparator_1(_self));
    _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_keys_1(_self), _key);
        return _addInPlace_2(_values_1(_self), _value);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_values_1(_self), _index, _value);
      }, []),
    );
    return _value;
  }, ["self", "key", "value"]),
  "{ :self :key :value |\n\t\tlet index = self.keys.indexOfBy(key, self.comparator);\n\t\t(index = 0).if {\n\t\t\tself.keys.add!(key);\n\t\t\tself.values.add!(value)\n\t\t} {\n\t\t\tself.values[index] := value\n\t\t};\n\t\tvalue\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_keys_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.keys.size\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_Dictionary_0);
  }, ["unused"]),
  "{ :unused |\n\t\tDictionary/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "Dictionary",
  "EqualityDictionary",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Dictionary(%)", [_associations_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t'Dictionary(%)'.format([self.associations])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "EqualityDictionary",
  "Dictionary",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_4(_newDictionary_0(), [], [], _equalsSign_2);
  }, []),
  "{\n\t\tnewDictionary().initializeSlots([], [], =)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "EqualityDictionary",
  "emptyDictionary",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_4(_newDictionary_0(), [], [], _equalsSign_2);
  }, []),
  "{\n\t\tnewDictionary().initializeSlots([], [], =)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "EqualityDictionary",
  "Dictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Dictionary_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAssociationList_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _assocationListToDicionary_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
            let __SplUnused3 = _at_2(__SplVar1, 1n);
            let _m = _at_2(__SplVar1, 2n);
            return _if_3(
              _equalsSign_2(_m, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _twoColumnMatrixToDictionary_1(_self);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "listToDictionary");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEmpty.if {\n\t\t\tDictionary()\n\t\t} {\n\t\t\tself.isAssociationList.if {\n\t\t\t\tself.assocationListToDicionary\n\t\t\t} {\n\t\t\t\tlet [_, m] = self.dimensions(2);\n\t\t\t\t(m = 2).if {\n\t\t\t\t\tself.twoColumnMatrixToDictionary\n\t\t\t\t} {\n\t\t\t\t\tself.error('listToDictionary')\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "EqualityDictionary",
  "listToDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Dictionary_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAssociationList_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _assocationListToDicionary_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
            let __SplUnused3 = _at_2(__SplVar1, 1n);
            let _m = _at_2(__SplVar1, 2n);
            return _if_3(
              _equalsSign_2(_m, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _twoColumnMatrixToDictionary_1(_self);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "listToDictionary");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEmpty.if {\n\t\t\tDictionary()\n\t\t} {\n\t\t\tself.isAssociationList.if {\n\t\t\t\tself.assocationListToDicionary\n\t\t\t} {\n\t\t\t\tlet [_, m] = self.dimensions(2);\n\t\t\t\t(m = 2).if {\n\t\t\t\t\tself.twoColumnMatrixToDictionary\n\t\t\t\t} {\n\t\t\t\t\tself.error('listToDictionary')\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "EqualityDictionary",
  "assocationListToDicionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _twoColumnMatrixToDictionary_1(_collect_2(_self, _keyAndValue_1));
  }, ["self"]),
  "{ :self |\n\t\tself.collect(\n\t\t\tkeyAndValue/1\n\t\t).twoColumnMatrixToDictionary\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "EqualityDictionary",
  "twoColumnMatrixToDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_transpose_1(_self), 2n);
    let _keys = _at_2(__SplVar2, 1n);
    let _values = _at_2(__SplVar2, 2n);
    _ifFalse_2(
      _isDuplicateFree_2(_keys, _equalsSign_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "twoColumnMatrixToDictionary: duplicate keys");
      }, []),
    );
    let _answer = _Dictionary_0();
    _keysMutateInPlace_2(_answer, _keys);
    _valuesMutateInPlace_2(_answer, _values);
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet [keys, values] = self.transpose;\n\t\tkeys.isDuplicateFree(=).ifFalse {\n\t\t\tself.error('twoColumnMatrixToDictionary: duplicate keys')\n\t\t};\n\t\tlet answer = Dictionary();\n\t\tanswer.keys := keys;\n\t\tanswer.values := values;\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "EqualityDictionary",
  "comparatorToDictionary",
  ["comparator/2"],
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _Dictionary_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _Map_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToDictionary");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
  "{ :comparator/2 |\n\t\t[\n\t\t\t{ comparator/2 == = } -> { Dictionary() },\n\t\t\t{ comparator/2 == == } -> { Map() },\n\t\t\t{ true } -> {\n\t\t\t\tcomparator/2.error('comparatorToDictionary')\n\t\t\t}\n\t\t].which\n\t}",
);
