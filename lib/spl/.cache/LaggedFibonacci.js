sl.addType(
  false,
  "LaggedFibonacci",
  "LaggedFibonacci",
  ["@Object", "@Equal", "@Iterator", "@RandomNumberGenerator", "@Stream"],
  ["parameters", "seed", "state"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LaggedFibonacci",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LaggedFibonacci",
);

sl.copyTraitMethodsToType(
  "@Iterator",
  "LaggedFibonacci",
);

sl.copyTraitMethodsToType(
  "@RandomNumberGenerator",
  "LaggedFibonacci",
);

sl.copyTraitMethodsToType(
  "@Stream",
  "LaggedFibonacci",
);

sl.addMethodToExistingType(
  "LaggedFibonacci",
  "LaggedFibonacci",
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
  "LaggedFibonacci",
  "LaggedFibonacci",
  "modulus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_parameters_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.parameters.at(3)\n\t}",
);

sl.addMethodToExistingType(
  "LaggedFibonacci",
  "LaggedFibonacci",
  "nextRandomFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_nextRandomFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.nextRandomFraction.Float\n\t}",
);

sl.addMethodToExistingType(
  "LaggedFibonacci",
  "LaggedFibonacci",
  "nextRandomFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_state_1(_self), 3n);
    let _j = _at_2(__SplVar1, 1n);
    let _k = _at_2(__SplVar1, 2n);
    let _x = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _s = _at_2(__SplVar2, 1n);
    let _r = _at_2(__SplVar2, 2n);
    let _m = _at_2(__SplVar2, 3n);
    let _z = _percentSign_2(_plusSign_2(_at_2(_x, _k), _at_2(_x, _j)), _m);
    _putInPlace_3(_x, _k, _z);
    _j = _hyphenMinus_2(_j, 1n);
    _k = _hyphenMinus_2(_k, 1n);
    _if_3(
      _lessThanSign_2(_j, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _j = _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifTrue_2(
          _lessThanSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _r;
          }, []),
        );
      }, []),
    );
    _stateMutateInPlace_2(_self, [_j, _k, _x]);
    return _solidus_2(_z, _m);
  }, ["self"]),
  "{ :self |\n\t\tlet [j, k, x] = self.state;\n\t\tlet [s, r, m] = self.parameters;\n\t\tlet z = x[k] + x[j] % m;\n\t\tx[k] := z;\n\t\tj := j - 1L;\n\t\tk := k - 1L;\n\t\t(j < 1L).if {\n\t\t\tj := r\n\t\t} {\n\t\t\t(k < 1L).ifTrue {\n\t\t\t\tk := r\n\t\t\t}\n\t\t};\n\t\tself.state := [j, k, x];\n\t\tz / m\n\t}",
);

sl.addMethodToExistingType(
  "LaggedFibonacci",
  "LaggedFibonacci",
  "resetInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_parameters_1(_self), 3n);
    let _s = _at_2(__SplVar3, 1n);
    let _r = _at_2(__SplVar3, 2n);
    let _m = _at_2(__SplVar3, 3n);
    let _k = _seed_1(_self);
    let _x = _List_2(_r, null);
    _toDo_3(
      1n,
      _r,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _k = _percentSign_2(
          _plusSign_2(
            _asterisk_2(_k, 6364136223846793005n),
            1442695040888963407n,
          ),
          _m,
        );
        return _putInPlace_3(_x, _i, _k);
      }, ["i"]),
    );
    return _stateMutateInPlace_2(_self, [_s, _r, _x]);
  }, ["self"]),
  "{ :self |\n\t\tlet [s, r, m] = self.parameters;\n\t\tlet k = self.seed;\n\t\tlet x = List(r, nil);\n\t\t1.toDo(r) { :i |\n\t\t\tk := k * 6364136223846793005L + 1442695040888963407L % m;\n\t\t\tx[i] := k\n\t\t};\n\t\tself.state := [s, r, x]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LaggedFibonacci",
  "LaggedFibonacci",
  ["s", "r", "k", "m"],
  sl.annotateFunction(function (_s, _r, _k, _m) {
    /* Statements */
    let _p = [_s, _r, _Integer_1(_m)];
    return _initializeInPlace_3(_newLaggedFibonacci_0(), _p, _k);
  }, ["s", "r", "k", "m"]),
  "{ :s :r :k :m |\n\t\tlet p = [s, r, Integer(m)];\n\t\tnewLaggedFibonacci().initialize!(p, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "LaggedFibonacci",
  "LaggedFibonacci",
  ["s", "r", "k", "m"],
  sl.annotateFunction(function (_s, _r, _k, _m) {
    /* Statements */
    let _p = [_s, _r, _Integer_1(_m)];
    return _initializeInPlace_3(_newLaggedFibonacci_0(), _p, _k);
  }, ["s", "r", "k", "m"]),
  "{ :s :r :k :m |\n\t\tlet p = [s, r, Integer(m)];\n\t\tnewLaggedFibonacci().initialize!(p, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LaggedFibonacci",
  "LaggedFibonacci",
  ["s", "r", "k"],
  sl.annotateFunction(function (_s, _r, _k) {
    /* Statements */
    return _LaggedFibonacci_4(_s, _r, _k, _circumflexAccent_2(2n, 64n));
  }, ["s", "r", "k"]),
  "{ :s :r :k |\n\t\tLaggedFibonacci(s, r, k, 2L ^ 64L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "LaggedFibonacci",
  "LaggedFibonacci",
  ["s", "r", "k"],
  sl.annotateFunction(function (_s, _r, _k) {
    /* Statements */
    return _LaggedFibonacci_4(_s, _r, _k, _circumflexAccent_2(2n, 64n));
  }, ["s", "r", "k"]),
  "{ :s :r :k |\n\t\tLaggedFibonacci(s, r, k, 2L ^ 64L)\n\t}",
);
