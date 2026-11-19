/*  Requires: List  */

sl.addType(
  false,
  "Association",
  "Association",
  ["@Object", "@Store", "@Copy", "@Equal", "@Compare"],
  ["key", "value"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Association",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Association",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Association",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Association",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Association",
);

sl.addMethodToExistingType(
  "Association",
  "Association",
  "compare",
  ["self", "anAssociation"],
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    return _compareOn_3(_self, _anAssociation, _key_1);
  }, ["self", "anAssociation"]),
  "{ :self :anAssociation |\n\t\tcompareOn(self, anAssociation, key/1)\n\t}",
);

sl.addMethodToExistingType(
  "Association",
  "Association",
  "depth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(1n, _depth_1(_value_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t1 + self.value.depth\n\t}",
);

sl.addMethodToExistingType(
  "Association",
  "Association",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isAssociation_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_key_1(_self), _key_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_2(_value_1(_self), _value_1(_anObject));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isAssociation & {\n\t\t\tself.key = anObject.key & {\n\t\t\t\taBlock(self.value, anObject.value)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Association",
  "Association",
  "keyAndValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_key_1(_self), _value_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.key, self.value]\n\t}",
);

sl.addMethodToExistingType(
  "Association",
  "Association",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("% -> %", [
      _printString_1(_key_1(_self)),
      _printString_1(_value_1(_self)),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t'% -> %'.format(\n\t\t\t[\n\t\t\t\tself.key.printString,\n\t\t\t\tself.value.printString\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Association",
  "Association",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _uncheckedAssociation_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tuncheckedAssociation(self, anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Association",
  "hyphenMinusGreaterThanSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _uncheckedAssociation_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tuncheckedAssociation(self, anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Association",
  "reverseAssociation",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _Association_2(_anObject, _self);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tAssociation(anObject, self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Association",
  "lessThanSignHyphenMinus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _Association_2(_anObject, _self);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tAssociation(anObject, self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Association",
  "uncheckedAssociation",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _initializeSlots_3(_newAssociation_0(), _self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tnewAssociation().initializeSlots(self, anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Association",
  "Association",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _key = _at_2(__SplVar1, 1n);
        let _value = _at_2(__SplVar1, 2n);
        return _Association_2(_key, _value);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [key, value] = each;\n\t\t\tAssociation(key, value)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Association",
  "hyphenMinusGreaterThanSign",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _key = _at_2(__SplVar1, 1n);
        let _value = _at_2(__SplVar1, 2n);
        return _Association_2(_key, _value);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [key, value] = each;\n\t\t\tAssociation(key, value)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Association",
  "keyAndValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _keyAndValue_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(keyAndValue/1)\n\t}",
);
