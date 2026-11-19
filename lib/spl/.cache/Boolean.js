sl.addType(
  true,
  "Boolean",
  "Boolean",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Json"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Boolean",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Boolean",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Boolean",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Boolean",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Boolean",
);

sl.copyTraitMethodsToType(
  "@Json",
  "Boolean",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "equalsSignEqualsSignGreaterThanSign",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tself.if {\n\t\t\taBlock()\n\t\t} {\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "Boolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "always",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _aBlock_0();
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\taBlock()\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "and",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    return _self && _aBlock_0();
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive: return _self && _aBlock_0();>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "ampersand",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    return _self && _aBlock_0();
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive: return _self && _aBlock_0();>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "assertIsBoolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "boole",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.if { 1L } { 0L }\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "compare",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _boole_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tcompareOn(self, operand, boole/1)\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "booleanToJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "evaluatingAnd",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself & {\n\t\t\tanObject.assertIsBoolean\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "ampersandAmpersand",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself & {\n\t\t\tanObject.assertIsBoolean\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "evaluatingOr",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _verticalLine_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself | {\n\t\t\tanObject.assertIsBoolean\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "verticalLineVerticalLine",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _verticalLine_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself | {\n\t\t\tanObject.assertIsBoolean\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "if",
  ["self", "whenTrue/0", "whenFalse/0"],
  sl.annotateFunction(function (_self, _whenTrue_0, _whenFalse_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Block definition: _self, _whenTrue_0, _whenFalse_0",
    );
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Block definition: _self, _whenTrue_0, _whenFalse_0",
    ); /* Primitive */
    return _self ? _whenTrue_0() : _whenFalse_0();
  }, ["self", "whenTrue/0", "whenFalse/0"]),
  "{ :self :whenTrue/0 :whenFalse/0 |\n\t\t<primitive: return _self ? _whenTrue_0() : _whenFalse_0();>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "ifFalse",
  ["self", "whenFalse/0"],
  sl.annotateFunction(function (_self, _whenFalse_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Block definition: _self, _whenFalse_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenFalse_0();
      }, []),
    );
  }, ["self", "whenFalse/0"]),
  "{ :self :whenFalse/0 |\n\t\tself.if {\n\t\t\tnil\n\t\t} {\n\t\t\twhenFalse()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "ifFalseIfTrue",
  ["self", "whenFalse/0", "whenTrue/0"],
  sl.annotateFunction(function (_self, _whenFalse_0, _whenTrue_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Block definition: _self, _whenFalse_0, _whenTrue_0",
    );
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Block definition: _self, _whenFalse_0, _whenTrue_0",
    ); /* Statements */
    return _if_3(_self, _whenTrue_0, _whenFalse_0);
  }, ["self", "whenFalse/0", "whenTrue/0"]),
  "{ :self :whenFalse/0 :whenTrue/0 |\n\t\tself.if(whenTrue/0, whenFalse/0)\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "ifTrue",
  ["self", "whenTrue/0"],
  sl.annotateFunction(function (_self, _whenTrue_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Block definition: _self, _whenTrue_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _whenTrue_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "whenTrue/0"]),
  "{ :self :whenTrue/0 |\n\t\tself.if {\n\t\t\twhenTrue()\n\t\t} {\n\t\t\tnil\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "implies",
  ["p", "q/0"],
  sl.annotateFunction(function (_p, _q_0) {
    sl.splArityCheck(_q_0, 0, "Block definition: _p, _q_0"); /* Statements */
    return _verticalLine_2(
      _not_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _q_0();
      }, []),
    );
  }, ["p", "q/0"]),
  "{ :p :q/0 |\n\t\tp.not | { q() }\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tself == anObject\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "not",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self ? false : true;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self ? false : true;>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "notAnd",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _verticalLine_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aBlock_0());
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t/* (self & { aBlock() } ).not */\n\t\tself.not | {\n\t\t\taBlock().not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "nand",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _verticalLine_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aBlock_0());
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t/* (self & { aBlock() } ).not */\n\t\tself.not | {\n\t\t\taBlock().not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "notOr",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _ampersand_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aBlock_0());
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tself.not & {\n\t\t\taBlock().not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "nor",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _ampersand_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aBlock_0());
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tself.not & {\n\t\t\taBlock().not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "or",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    return _self || _aBlock_0();
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive: return _self || _aBlock_0();>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "verticalLine",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    return _self || _aBlock_0();
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive: return _self || _aBlock_0();>\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return "true";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "false";
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.if {\n\t\t\t'true'\n\t\t} {\n\t\t\t'false'\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Boolean",
  "Boolean",
  "xor",
  ["self", "aBoolean"],
  sl.annotateFunction(function (_self, _aBoolean) {
    /* Statements */
    return _if_3(
      _aBoolean,
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, false);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, true);
      }, []),
    );
  }, ["self", "aBoolean"]),
  "{ :self :aBoolean |\n\t\taBoolean.if { self = false } { self = true }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Boolean",
  "assertIsBoolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "assertIsBoolean");
  }, ["self"]),
  "{ :self |\n\t\tself.error('assertIsBoolean')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "Boolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Boolean: not 0 or 1");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 0).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t(self = 1).if {\n\t\t\t\ttrue\n\t\t\t} {\n\t\t\t\tself.error('Boolean: not 0 or 1')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "Boolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Boolean: not 0 or 1");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 0).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t(self = 1).if {\n\t\t\t\ttrue\n\t\t\t} {\n\t\t\t\tself.error('Boolean: not 0 or 1')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "assertIsBoole",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_self, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "assertIsBoole: not 0 or 1");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 0 | { self = 1 }).if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('assertIsBoole: not 0 or 1')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "assertIsBoole",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_self, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "assertIsBoole: not 0 or 1");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 0 | { self = 1 }).if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('assertIsBoole: not 0 or 1')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "evaluatingAnd",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitAnd(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "evaluatingAnd",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitAnd(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "ampersandAmpersand",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitAnd(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "ampersandAmpersand",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitAnd(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "evaluatingOr",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitOr(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "evaluatingOr",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitOr(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Boolean",
  "verticalLineVerticalLine",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitOr(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Boolean",
  "verticalLineVerticalLine",
  ["self", "aBoole"],
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
  "{ :self :aBoole |\n\t\tself.assertIsBoole.bitOr(aBoole.assertIsBoole)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Boolean",
  "isBooleanString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, "true"),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, "false");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself = 'true' | {\n\t\t\tself = 'false'\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Boolean",
  "parseBoolean",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_self, "true"),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, "false"),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\t(self = 'true').if {\n\t\t\ttrue\n\t\t} {\n\t\t\t(self = 'false').if {\n\t\t\t\tfalse\n\t\t\t} {\n\t\t\t\telseClause()\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Boolean",
  "parseBoolean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseBoolean_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseBoolean");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseBoolean {\n\t\t\tself.error('parseBoolean')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Boolean",
  "isBooleanVector",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isBoolean_1);
  }, ["self"]),
  "{ :self |\n\t\tself.allSatisfy(isBoolean/1)\n\t}",
);
