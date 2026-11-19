/*  Requires: RandomNumberGenerator Iterator Stream  */

sl.addType(
  false,
  "LinearCongruential",
  "LinearCongruential",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["parameters", "seed", "state"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LinearCongruential",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LinearCongruential",
);

sl.copyTraitMethodsToType(
  "@Iterator",
  "LinearCongruential",
);

sl.copyTraitMethodsToType(
  "@RandomNumberGenerator",
  "LinearCongruential",
);

sl.copyTraitMethodsToType(
  "@Stream",
  "LinearCongruential",
);

sl.addMethodToExistingType(
  "LinearCongruential",
  "LinearCongruential",
  "initializeInPlace",
  ["self", "parameters", "seed"],
  sl.annotateFunction(function (_self, _parameters, _seed) {
    /* Statements */
    _parametersMutateInPlace_2(_self, _parameters);
    _seedMutateInPlace_2(_self, _seed);
    _resetInPlace_1(_self);
    return _self;
  }, ["self", "parameters", "seed"]),
  "{ :self :parameters :seed |\n\t\tself.parameters := parameters;\n\t\tself.seed := seed;\n\t\tself.reset!;\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "LinearCongruential",
  "LinearCongruential",
  "modulus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_parameters_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.parameters.at(3)\n\t}",
);

sl.addMethodToExistingType(
  "LinearCongruential",
  "LinearCongruential",
  "nextRandomFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_nextState_1(_self), _modulus_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.nextState / self.modulus\n\t}",
);

sl.addMethodToExistingType(
  "LinearCongruential",
  "LinearCongruential",
  "nextState",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _c = _at_2(__SplVar1, 2n);
    let _m = _at_2(__SplVar1, 3n);
    return _stateMutateInPlace_2(
      _self,
      _reverseSolidusReverseSolidus_2(
        _plusSign_2(_asterisk_2(_state_1(_self), _a), _c),
        _m,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [a, c, m] = self.parameters;\n\t\tself.state := (self.state * a + c) \\\\ m\n\t}",
);

sl.addMethodToExistingType(
  "LinearCongruential",
  "LinearCongruential",
  "resetInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stateMutateInPlace_2(_self, _seed_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.state := self.seed\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LinearCongruential",
  "LinearCongruential",
  ["parameters", "seed"],
  sl.annotateFunction(function (_parameters, _seed) {
    /* Statements */
    return _initializeInPlace_3(_newLinearCongruential_0(), _parameters, _seed);
  }, ["parameters", "seed"]),
  "{ :parameters :seed |\n\t\tnewLinearCongruential().initialize!(parameters, seed)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LinearCongruential",
  "numericalRecipesLinearCongruential",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LinearCongruential_2([3877n, 29573n, 139968n], _self);
  }, ["self"]),
  "{ :self |\n\t\tLinearCongruential(\n\t\t\t[3877, 29573, 139968],\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "LinearCongruential",
  "numericalRecipesLinearCongruential",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LinearCongruential_2([3877n, 29573n, 139968n], _self);
  }, ["self"]),
  "{ :self |\n\t\tLinearCongruential(\n\t\t\t[3877, 29573, 139968],\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LinearCongruential",
  "lehmerGenerator",
  ["p", "s0"],
  sl.annotateFunction(function (_p, _s0) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_p, 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _m = _at_2(__SplVar2, 2n);
    return _if_3(
      _isCoprime_2(_s0, _m),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _s0;
        return _BlockStream_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _s;
            _s = _percentSign_2(_asterisk_2(_a, _x), _m);
            return _solidus_2(_x, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _s = _s0;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "lehmerGenerator: s not coprime with m");
      }, []),
    );
  }, ["p", "s0"]),
  "{ :p :s0 |\n\t\tlet [a, m] = p;\n\t\ts0.isCoprime(m).if {\n\t\t\tlet s = s0;\n\t\t\tBlockStream {\n\t\t\t\tlet x = s;\n\t\t\t\ts := (a * x) % m;\n\t\t\t\tx / m\n\t\t\t} {\n\t\t\t\ts := s0\n\t\t\t}\n\t\t} {\n\t\t\tp.error('lehmerGenerator: s not coprime with m')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LinearCongruential",
  "lehmerGenerator",
  ["p", "s", "n"],
  sl.annotateFunction(function (_p, _s, _n) {
    /* Statements */
    return _next_2(_lehmerGenerator_2(_p, _s), _n);
  }, ["p", "s", "n"]),
  "{ :p :s :n |\n\t\tlehmerGenerator(p, s).next(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LinearCongruential",
  "linearCongruential",
  ["self", "n", "shape"],
  sl.annotateFunction(function (_self, _n, _shape) {
    /* Statements */
    let _k = _product_1(_shape);
    return _reshape_2(
      _nestList_3(
        _linearCongruentialFunction_1(_self),
        _n,
        _hyphenMinus_2(_k, 1n),
      ),
      _shape,
    );
  }, ["self", "n", "shape"]),
  "{ :self :n :shape |\n\t\tlet k = shape.product;\n\t\tself.linearCongruentialFunction\n\t\t.nestList(n, k - 1)\n\t\t.reshape(shape)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LinearCongruential",
  "linearCongruentialFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _c = _at_2(__SplVar3, 2n);
    let _m = _at_2(__SplVar3, 3n);
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _reverseSolidusReverseSolidus_2(
        _plusSign_2(_asterisk_2(_n, _a), _c),
        _m,
      );
    }, ["n"]);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, c, m] = self;\n\t\t{ :n |\n\t\t\t((n * a) + c) \\\\ m\n\t\t}\n\t}",
);
