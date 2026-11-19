sl.addType(
  true,
  "Record",
  "Record",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Json",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Record",
);

sl.copyTraitMethodsToType(
  "@New",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Json",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Record",
);

sl.copyTraitMethodsToType(
  "@At",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Put",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Add",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "Record",
);

sl.copyTraitMethodsToType(
  "@Dictionary",
  "Record",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "Dictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Dictionary_1(_associations_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDictionary(self.associations)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "recordToDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Dictionary_1(_associations_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDictionary(self.associations)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "identity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "atIfAbsent",
  ["self", "aString", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _aString, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _aString, _ifAbsent_0",
    ); /* Primitive */
    if (Object.hasOwn(_self, _aString)) {
      return _self[_aString];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "aString", "ifAbsent/0"]),
  "{ :self :aString :ifAbsent/0 |\n\t\t<primitive:\n\t\tif(Object.hasOwn(_self, _aString)) {\n\t\t\treturn _self[_aString];\n\t\t}\n\t\t>\n\t\tifAbsent()\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "comparator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2;
  }, ["self"]),
  "{ :self |\n\t\t==\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(concisePrintString/1)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "encodeIni",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.encodeIni(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.encodeIni(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _deepAllSatisfy_2(_self, _isJson_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedEncodeJson_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "encodeJson: invalid items");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.deepAllSatisfy(isJson/1).if {\n\t\t\tself.uncheckedEncodeJson\n\t\t} {\n\t\t\tself.error('encodeJson: invalid items')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "recordToJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _deepAllSatisfy_2(_self, _isJson_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedEncodeJson_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "encodeJson: invalid items");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.deepAllSatisfy(isJson/1).if {\n\t\t\tself.uncheckedEncodeJson\n\t\t} {\n\t\t\tself.error('encodeJson: invalid items')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "includesKey",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return Object.hasOwn(_self, _key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn Object.hasOwn(_self, _key);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "indices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.keys(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.keys(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "keys",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.keys(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.keys(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "isJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isJson_1);
  }, ["self"]),
  "{ :self |\n\t\tself.allSatisfy(isJson/1)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isLiteral_1);
  }, ["self"]),
  "{ :self |\n\t\tself.allSatisfy(isLiteral/1)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "keyType",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "String";
  }, ["unused"]),
  "{ :unused |\n\t\t'String'\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "keysAndValuesDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Primitive */
    Object.entries(_self).forEach(function (entry) {
      _aBlock_2(entry[0], entry[1]);
    });
    /* Statements */
    return null;
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\t<primitive:\n\t\tObject.entries(_self).forEach(function(entry) {\n\t\t\t_aBlock_2(entry[0], entry[1]);\n\t\t});\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _printString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(printString/1)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "propertyRead",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self[_aString];
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\t<primitive:\n\t\treturn _self[_aString];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "propertyWrite",
  ["self", "aString", "anObject"],
  sl.annotateFunction(function (_self, _aString, _anObject) {
    /* Primitive */
    return _self[_aString] = _anObject;
  }, ["self", "aString", "anObject"]),
  "{ :self :aString :anObject |\n\t\t<primitive:\n\t\treturn _self[_aString] = _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "putInPlace",
  ["self", "aString", "anObject"],
  sl.annotateFunction(function (_self, _aString, _anObject) {
    /* Primitive */
    if (typeof _aString === "string") {
      _self[_aString] = _anObject;
      return _anObject;
    }
    /* Statements */
    return _error_3(_self, "put!: key not a string", [_typeName_1(_aString)]);
  }, ["self", "aString", "anObject"]),
  "{ :self :aString :anObject |\n\t\t<primitive:\n\t\tif(typeof _aString === 'string') {\n\t\t\t_self[_aString] = _anObject;\n\t\t\treturn _anObject;\n\t\t}\n\t\t>\n\t\tself.error('put!: key not a string', [aString.typeName])\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "removeKeyIfAbsentInPlace",
  ["self", "key", "aBlock"],
  sl.annotateFunction(function (_self, _key, _aBlock) {
    /* Primitive */
    if (Object.hasOwn(_self, _key)) {
      const removed = _self[_key];
      delete _self[_key];
      return removed;
    } else {
      return _aBlock();
    }
  }, ["self", "key", "aBlock"]),
  "{ :self :key :aBlock |\n\t\t<primitive:\n\t\tif(Object.hasOwn(_self, _key)) {\n\t\t\tconst removed = _self[_key];\n\t\t\tdelete _self[_key];\n\t\t\treturn removed;\n\t\t} else {\n\t\t\treturn _aBlock();\n\t\t}\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(
      Object.keys(_self).length,
    );
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(\n\t\t\tObject.keys(_self).length\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "species",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _emptySpecies_1(_Record_0);
  }, ["self"]),
  "{ :self |\n\t\tRecord/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(storeString/1)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "storeStringUsing",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _formatKey_1 = sl.annotateFunction(function (_k) {
      /* Statements */
      return _if_3(
        _includes_2(_k, " "),
        sl.annotateFunction(function () {
          /* Statements */
          return _storeString_1(_k);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _k;
        }, []),
      );
    }, ["k"]);
    sl.splArityCheck(_formatKey_1, 1, "Initializer: _formatKey_1");
    return _storeStringLiteral_7(
      _self,
      "(:)",
      "(",
      ")",
      _formatKey_1,
      ": ",
      _aBlock_1,
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet formatKey = { :k |\n\t\t\tk.includes(' ').if {\n\t\t\t\tk.storeString\n\t\t\t} {\n\t\t\t\tk\n\t\t\t}\n\t\t};\n\t\tself.storeStringLiteral(\n\t\t\t'(:)',\n\t\t\t'(', ')',\n\t\t\tformatKey/1, ': ', aBlock/1\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "uncheckedAt",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self[_key];
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn _self[_key];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "uncheckedPutInPlace",
  ["self", "key", "value"],
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self[_key] = _value;
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
  "{ :self :key :value |\n\t\t<primitive:\n\t\t_self[_key] = _value;\n\t\t>\n\t\tvalue\n\t}",
);

sl.addMethodToExistingType(
  "Record",
  "Record",
  "values",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.values(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.values(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Record",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isAssociationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _matrixToRecord_1(_collect_2(_self, _keyAndValue_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _matrixToRecord_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isAssociationList.if {\n\t\t\tself.collect(keyAndValue/1).matrixToRecord\n\t\t} {\n\t\t\tself.matrixToRecord\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Record",
  "matrixToRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ampersand_2(
            _isList_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _equalsSign_2(_size_1(_each), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isString_1(_at_2(_each, 1n));
                }, []),
              );
            }, []),
          );
        }, ["each"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMatrixToRecord_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>matrixToRecord");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.allSatisfy { :each |\n\t\t\teach.isList & {\n\t\t\t\teach.size = 2 & {\n\t\t\t\t\teach.at(1).isString\n\t\t\t\t}\n\t\t\t}\n\t\t}.if {\n\t\t\tself.uncheckedMatrixToRecord\n\t\t} {\n\t\t\tself.error('List>>matrixToRecord')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Record",
  "uncheckedMatrixToRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.fromEntries(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.fromEntries(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Record",
  "Record",
  [],
  sl.annotateFunction(function () {
    /* Primitive */
    return Object.create(null);
  }, []),
  "{\n\t\t<primitive:\n\t\treturn Object.create(null);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Record",
  "parseUnquotedAttributeList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1(
      _collect_2(
        _words_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _parts = _splitOn_2(_each, "=");
          return _hyphenMinusGreaterThanSign_2(
            _at_2(_parts, 1n),
            _if_3(
              _equalsSign_2(_size_1(_parts), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return "true";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_parts, 2n);
              }, []),
            ),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.words.collect { :each |\n\t\t\tlet parts = each.splitOn('=');\n\t\t\tparts[1] -> (parts.size = 1).if {\n\t\t\t\t'true'\n\t\t\t} {\n\t\t\t\tparts[2]\n\t\t\t}\n\t\t}.Record\n\t}",
);
