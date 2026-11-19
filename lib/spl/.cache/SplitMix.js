/*  Requires: RandomNumberGenerator Iterator Stream  */

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SplitMix",
  "splitMix32RandomNumberGenerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let a = _self;
    return function () {
      a |= 0;
      a = a + 0x9e3779b9 | 0;
      let t = a ^ a >>> 15;
      t = Math.imul(t, 0x85ebca6b);
      t = t ^ t >>> 13;
      t = Math.imul(t, 0xc2b2ae35);
      return ((t = t ^ t >>> 16) >>> 0) / 4294967296;
    };
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tlet a = _self;\n\t\treturn function () {\n\t\t\ta |= 0;\n\t\t\ta = a + 0x9e3779b9 | 0;\n\t\t\tlet t = a ^ a >>> 15;\n\t\t\tt = Math.imul(t, 0x85ebca6b);\n\t\t\tt = t ^ t >>> 13;\n\t\t\tt = Math.imul(t, 0xc2b2ae35);\n\t\t\treturn ((t = t ^ t >>> 16) >>> 0) / 4294967296;\n\t\t};\n\t\t>\n\t}",
);

sl.addType(
  false,
  "SplitMix",
  "SplitMix",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["seed", "block"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SplitMix",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SplitMix",
);

sl.copyTraitMethodsToType(
  "@Iterator",
  "SplitMix",
);

sl.copyTraitMethodsToType(
  "@RandomNumberGenerator",
  "SplitMix",
);

sl.copyTraitMethodsToType(
  "@Stream",
  "SplitMix",
);

sl.addMethodToExistingType(
  "SplitMix",
  "SplitMix",
  "initializeInPlace",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    _seedMutateInPlace_2(_self, _aNumber);
    _resetInPlace_1(_self);
    return _self;
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.seed := aNumber;\n\t\tself.reset!;\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "SplitMix",
  "SplitMix",
  "nextRandomFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_0 = _block_1(_self);
    sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
    return _f_0();
  }, ["self"]),
  "{ :self |\n\t\tlet f/0 = self.block;\n\t\tf()\n\t}",
);

sl.addMethodToExistingType(
  "SplitMix",
  "SplitMix",
  "resetInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _blockMutateInPlace_2(
      _self,
      _splitMix32RandomNumberGenerator_1(_seed_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.block := self.seed.splitMix32RandomNumberGenerator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SplitMix",
  "SplitMix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newSplitMix_0(), _SmallInteger_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tnewSplitMix().initialize!(\n\t\t\tSmallInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SplitMix",
  "SplitMix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newSplitMix_0(), _SmallInteger_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tnewSplitMix().initialize!(\n\t\t\tSmallInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "SplitMix",
  "SplitMix",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _SplitMix_1(_absoluteTime_1(_system));
  }, []),
  "{\n\t\tSplitMix(system.absoluteTime)\n\t}",
);
