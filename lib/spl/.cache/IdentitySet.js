/*  Requires: List  */

sl.addType(
  true,
  "IdentitySet",
  "IdentitySet",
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
    "@Set",
  ],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@New",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Store",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Do",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Add",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Unordered",
  "IdentitySet",
);

sl.copyTraitMethodsToType(
  "@Set",
  "IdentitySet",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Array.from(_self);>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "identitySetToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Array.from(_self);>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "do",
  ["self", "aBlock"],
  sl.annotateFunction(function (_self, _aBlock) {
    /* Primitive */
    _self.forEach(function (item) {
      _aBlock(item);
    });
    /* Statements */
    return null;
  }, ["self", "aBlock"]),
  "{ :self :aBlock |\n\t\t<primitive:\n\t\t_self.forEach(function(item) {\n\t\t\t_aBlock(item);\n\t\t});\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "includeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifFalse_2(
      _isImmediate_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "IdentitySet>>include: non-immediate entry", [
          _anObject,
        ]);
      }, []),
    );
    return _uncheckedIncludeInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isImmediate.ifFalse {\n\t\t\tself.error('IdentitySet>>include: non-immediate entry', [anObject])\n\t\t};\n\t\tself.uncheckedInclude!(anObject)\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "includes",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self.has(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: return _self.has(_anObject);>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
  "{ :self |\n\t\t['size']\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.clear();
    /* Statements */
    return null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: _self.clear();>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "removeIfAbsentInPlace",
  ["self", "anObject", "aBlock/0"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _anObject, _aBlock_0",
    ); /* Primitive */
    if (_self.has(_anObject)) {
      _self.delete(_anObject);
      return _anObject;
    } else {
      return _aBlock_0();
    }
  }, ["self", "anObject", "aBlock/0"]),
  "{ :self :anObject :aBlock/0 |\n\t\t<primitive:\n\t\tif(_self.has(_anObject)) {\n\t\t\t_self.delete(_anObject);\n\t\t\treturn _anObject;\n\t\t} else {\n\t\t\treturn _aBlock_0();\n\t\t}\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Set(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return new Set(_self);>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.size;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.size;>\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_IdentitySet_0);
  }, ["unused"]),
  "{ :unused |\n\t\tIdentitySet/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("IdentitySet(%)", [_storeString_1(_List_1(_self))]);
  }, ["self"]),
  "{ :self |\n\t\t'IdentitySet(%)'.format([self.List.storeString])\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "uncheckedIncludeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.add(_anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.add(_anObject);>\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "uncheckedIncludeAllInPlace",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Primitive */
    for (const item of _aCollection) {
      _self.add(item);
    }
    /* Statements */
    return _aCollection;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\t<primitive:\n\t\tfor (const item of _aCollection) {\n\t\t\t_self.add(item);\n\t\t};\n\t\t>\n\t\taCollection\n\t}",
);

sl.addMethodToExistingType(
  "IdentitySet",
  "IdentitySet",
  "uncheckedRemove",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.delete(_anObject);
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t_self.delete(_anObject);\n\t\treturn _anObject;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "IdentitySet",
  "IdentitySet",
  [],
  sl.annotateFunction(function () {
    /* Primitive */
    return new Set();
  }, []),
  "{\n\t\t<primitive: return new Set();>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "IdentitySet",
  "IdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _IdentitySet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = IdentitySet();\n\t\tanswer.includeAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "IdentitySet",
  "IdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_values_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.values.IdentitySet\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IdentitySet",
  "IdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _allSatisfy_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("List>>IdentitySet: non-immediate entry");
      }, []),
    );
    return _uncheckedIdentitySet_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.allSatisfy(isImmediate/1).ifFalse {\n\t\t\t'List>>IdentitySet: non-immediate entry'.error\n\t\t};\n\t\tself.uncheckedIdentitySet\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IdentitySet",
  "uncheckedIdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Set(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return new Set(_self);>\n\t}",
);
