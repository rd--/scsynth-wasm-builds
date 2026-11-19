/*  Requires: RandomNumberGenerator Iterator Stream  */

sl.addType(
  false,
  "MersenneTwister",
  "MersenneTwister",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["seed", "block"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "MersenneTwister",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "MersenneTwister",
);

sl.copyTraitMethodsToType(
  "@Iterator",
  "MersenneTwister",
);

sl.copyTraitMethodsToType(
  "@RandomNumberGenerator",
  "MersenneTwister",
);

sl.copyTraitMethodsToType(
  "@Stream",
  "MersenneTwister",
);

sl.addMethodToExistingType(
  "MersenneTwister",
  "MersenneTwister",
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
  "MersenneTwister",
  "MersenneTwister",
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
  "MersenneTwister",
  "MersenneTwister",
  "resetInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _blockMutateInPlace_2(
      _self,
      _mt53RandomNumberGenerator_1(_seed_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.block := self.seed.mt53RandomNumberGenerator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "MersenneTwister",
  "MersenneTwister",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(
      _newMersenneTwister_0(),
      _SmallInteger_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewMersenneTwister().initialize!(\n\t\t\tSmallInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "MersenneTwister",
  "MersenneTwister",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(
      _newMersenneTwister_0(),
      _SmallInteger_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewMersenneTwister().initialize!(\n\t\t\tSmallInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "MersenneTwister",
  "mt53RandomNumberGenerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const mt = new sl.MersenneTwister(_self);
    return function () {
      return mt.genrand_res53();
    };
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst mt = new sl.MersenneTwister(_self);\n\t\treturn function () {\n\t\t\treturn mt.genrand_res53();\n\t\t};\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "MersenneTwister",
  "mt53RandomNumberGenerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const mt = new sl.MersenneTwister(_self);
    return function () {
      return mt.genrand_res53();
    };
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst mt = new sl.MersenneTwister(_self);\n\t\treturn function () {\n\t\t\treturn mt.genrand_res53();\n\t\t};\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "MersenneTwister",
  "MersenneTwister",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _MersenneTwister_1(_absoluteTime_1(_system));
  }, []),
  "{\n\t\tMersenneTwister(system.absoluteTime)\n\t}",
);
