sl.addType(
  false,
  "PoissonProcess",
  "PoissonProcess",
  ["@Object"],
  ["mu"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PoissonProcess",
);

sl.addMethodToExistingType(
  "PoissonProcess",
  "PoissonProcess",
  "Stream",
  ["self", "r", "t0"],
  sl.annotateFunction(function (_self, _r, _t0) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _t = _t0;
    let _k = 0n;
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [_t, _k];
        _t = _plusSign_2(_t, _exponentialDistribution_2(_r, _mu));
        _k = _plusSign_2(_k, 1n);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _t = _t0;
        return _k = 0n;
      }, []),
    );
  }, ["self", "r", "t0"]),
  "{ :self :r :t0 |\n\t\tlet mu = self.mu;\n\t\tlet t = t0;\n\t\tlet k = 0;\n\t\tBlockStream {\n\t\t\tlet answer = [t, k];\n\t\t\tt := t + r.exponentialDistribution(mu);\n\t\t\tk := k + 1;\n\t\t\tanswer\n\t\t} {\n\t\t\tt := t0;\n\t\t\tk := 0\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "PoissonProcess",
  "PoissonProcess",
  "randomFunction",
  ["self", "r", "t", "n"],
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_t, 2n);
    let _tMin = _at_2(__SplVar1, 1n);
    let _tMax = _at_2(__SplVar1, 2n);
    return _timeSeriesRandomFunction_3(_Stream_3(_self, _r, _tMin), _t, _n);
  }, ["self", "r", "t", "n"]),
  "{ :self :r :t :n |\n\t\tlet [tMin, tMax] = t;\n\t\tself.Stream(r, tMin).timeSeriesRandomFunction(t, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "PoissonProcess",
  "PoissonProcess",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newPoissonProcess_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewPoissonProcess().initializeSlots(mu)\n\t}",
);
