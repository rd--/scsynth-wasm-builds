sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "PoissonDistribution",
  "poissonDistribution",
  ["self", "mu"],
  sl.annotateFunction(function (_self, _mu) {
    /* Statements */
    let _k = 0n;
    let _r = _nextRandomFloat_1(_self);
    let _t = _exp_1(_negate_1(_mu));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_r, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _k = _plusSign_2(_k, 1n);
        return _r = _asterisk_2(_r, _nextRandomFloat_1(_self));
      }, []),
    );
    return _k;
  }, ["self", "mu"]),
  "{ :self :mu |\n\t\tlet k = 0L;\n\t\tlet r = self.nextRandomFloat;\n\t\tlet t = mu.negate.exp;\n\t\t{\n\t\t\tr > t\n\t\t}.whileTrue {\n\t\t\tk := k + 1L;\n\t\t\tr := r * self.nextRandomFloat\n\t\t};\n\t\tk\n\t}",
);

sl.addType(
  false,
  "PoissonDistribution",
  "PoissonDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PoissonDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "PoissonDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "PoissonDistribution",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _a = _exp_1(_hyphenMinus_1(_mu));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _sum_1(
        _collect_2(
          _to_2(0.0, _x),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(_a, _circumflexAccent_2(_mu, _i)),
              _exclamationMark_1(_i),
            );
          }, ["i"]),
        ),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet a = mu.-.exp;\n\t\t{ :x |\n\t\t\t0.0.to(x).collect { :i |\n\t\t\t\t(a * (mu ^ i)) / i.!\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "kurtosis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(3.0, _solidus_2(1.0, _mu_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t3.0 + (1.0 / self.mu)\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.mu\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _exp_1(
        _hyphenMinus_2(
          _hyphenMinus_2(_asterisk_2(_x, _log_1(_mu)), _mu),
          _logGamma_1(_plusSign_2(_x, 1.0)),
        ),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\t{ :x |\n\t\t\t(x * mu.log - mu - (x + 1.0).logGamma).exp\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _poissonDistribution_2(_rng, _mu);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet mu = self.mu;\n\t\t{\n\t\t\trng.poissonDistribution(mu)\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "skewness",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sqrt_1(_mu_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.mu.sqrt\n\t}",
);

sl.addMethodToExistingType(
  "PoissonDistribution",
  "PoissonDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.mu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "PoissonDistribution",
  "PoissonDistribution",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newPoissonDistribution_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewPoissonDistribution().initializeSlots(mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "PoissonDistribution",
  "PoissonDistribution",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newPoissonDistribution_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewPoissonDistribution().initializeSlots(mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "PoissonDistribution",
  "PoissonDistribution",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newPoissonDistribution_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewPoissonDistribution().initializeSlots(mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "PoissonDistribution",
  "PoissonDistribution",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newPoissonDistribution_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewPoissonDistribution().initializeSlots(mu)\n\t}",
);
