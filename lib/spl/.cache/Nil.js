sl.addType(
  true,
  "Nil",
  "Nil",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Json"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Nil",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Nil",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Nil",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Nil",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Nil",
);

sl.copyTraitMethodsToType(
  "@Json",
  "Nil",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "compare",
  ["unused", "operand"],
  sl.annotateFunction(function (_unused, _operand) {
    /* Statements */
    return _ifNil_3(
      _operand,
      sl.annotateFunction(function () {
        /* Statements */
        return 0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1;
      }, []),
    );
  }, ["unused", "operand"]),
  "{ :unused :operand |\n\t\toperand.ifNil {\n\t\t\t0\n\t\t} {\n\t\t\t-1\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.printString\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "nilToJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "evaluatingIfNil",
  ["unused", "anObject"],
  sl.annotateFunction(function (_unused, _anObject) {
    /* Statements */
    return _anObject;
  }, ["unused", "anObject"]),
  "{ :unused :anObject |\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "questionMarkQuestionMark",
  ["unused", "anObject"],
  sl.annotateFunction(function (_unused, _anObject) {
    /* Statements */
    return _anObject;
  }, ["unused", "anObject"]),
  "{ :unused :anObject |\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "ifNil",
  ["self", "whenNil/0", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNil_0, _whenNotNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNil/0", "whenNotNil/0"]),
  "{ :self :whenNil/0 :whenNotNil/0 |\n\t\twhenNil()\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "ifNil",
  ["self", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNil/0"]),
  "{ :self :whenNil/0 |\n\t\twhenNil()\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "questionMark",
  ["self", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNil/0"]),
  "{ :self :whenNil/0 |\n\t\twhenNil()\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "ifNotNil",
  ["self", "whenNotNil/0", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNotNil_0, _whenNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNotNil/0", "whenNil/0"]),
  "{ :self :whenNotNil/0 :whenNil/0 |\n\t\twhenNil()\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "ifNotNil",
  ["self", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0",
    ); /* Statements */
    return null;
  }, ["self", "whenNotNil/0"]),
  "{ :self :whenNotNil/0 |\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "exclamationMarkQuestionMark",
  ["self", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0",
    ); /* Statements */
    return null;
  }, ["self", "whenNotNil/0"]),
  "{ :self :whenNotNil/0 |\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isNil_1(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isNil\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isNil_1(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isNil\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isNil",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isNotNil",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "isSimilar",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself = anObject\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "tilde",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself = anObject\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "replaceNil",
  ["unused", "anObject"],
  sl.annotateFunction(function (_unused, _anObject) {
    /* Statements */
    return _anObject;
  }, ["unused", "anObject"]),
  "{ :unused :anObject |\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "shallowCopy",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return null;
  }, ["unused"]),
  "{ :unused |\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Nil",
  "Nil",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "nil";
  }, ["self"]),
  "{ :self |\n\t\t'nil'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "evaluatingIfNil",
  ["self", "unused"],
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
  "{ :self :unused |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "questionMarkQuestionMark",
  ["self", "unused"],
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
  "{ :self :unused |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "ifNil",
  ["self", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0",
    ); /* Statements */
    return _self;
  }, ["self", "whenNil/0"]),
  "{ :self :whenNil/0 |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "questionMark",
  ["self", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0",
    ); /* Statements */
    return _self;
  }, ["self", "whenNil/0"]),
  "{ :self :whenNil/0 |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "ifNil",
  ["self", "whenNil/0", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNil_0, _whenNotNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNil/0", "whenNotNil/0"]),
  "{ :self :whenNil/0 :whenNotNil/0 |\n\t\twhenNotNil()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "ifNotNil",
  ["self", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNotNil/0"]),
  "{ :self :whenNotNil/0 |\n\t\twhenNotNil()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "exclamationMarkQuestionMark",
  ["self", "whenNotNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNotNil/0"]),
  "{ :self :whenNotNil/0 |\n\t\twhenNotNil()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "ifNotNil",
  ["self", "whenNotNil/0", "whenNil/0"],
  sl.annotateFunction(function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Block definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Block definition: _self, _whenNotNil_0, _whenNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNotNil/0", "whenNil/0"]),
  "{ :self :whenNotNil/0 :whenNil/0 |\n\t\twhenNotNil()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "isNil",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "isNotNil",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Nil",
  "replaceNil",
  ["self", "unused"],
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
  "{ :self :unused |\n\t\tself\n\t}",
);
