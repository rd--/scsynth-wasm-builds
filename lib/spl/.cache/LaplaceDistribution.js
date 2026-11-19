sl.addType(
  false,
  "LaplaceDistribution",
  "LaplaceDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "beta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LaplaceDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LaplaceDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "LaplaceDistribution",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _y = _solidus_2(
        _exp_1(_solidus_2(_negate_1(_abs_1(_hyphenMinus_2(_x, _mu))), _beta)),
        2n,
      );
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, _mu),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(1n, _y);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _y;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\tlet y = ((x - mu).abs.negate / beta).exp / 2;\n\t\t\t(x >= mu).if {\n\t\t\t\t1 - y\n\t\t\t} {\n\t\t\t\ty\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "entropy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_log_1(_asterisk_2(2n, _beta_1(_self))), 1n);
  }, ["self"]),
  "{ :self |\n\t\t(2 * self.beta).log + 1\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.mu\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "median",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.mu\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "mode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.mu\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _exp_1(_solidus_2(_negate_1(_abs_1(_hyphenMinus_2(_x, _mu))), _beta)),
        _asterisk_2(2n, _beta),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\t((x - mu).abs.negate / beta).exp / (2 * beta)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _hyphenMinus_2(_nextRandomFloat_1(_rng), 0.5);
        return _hyphenMinus_2(
          _mu,
          _asterisk_2(
            _asterisk_2(_beta, _sign_1(_u)),
            _log_1(_hyphenMinus_2(1n, _asterisk_2(2n, _abs_1(_u)))),
          ),
        );
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet mu = self.mu;\n\t\tlet beta = self.beta;\n\t\t{\n\t\t\tlet u = rng.nextRandomFloat - 0.5;\n\t\t\tmu - (beta * u.sign * (1 - (2 * u.abs)).log)\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "skewness",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
  "{ :unused |\n\t\t0\n\t}",
);

sl.addMethodToExistingType(
  "LaplaceDistribution",
  "LaplaceDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2n, _square_1(_beta_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t2 * self.beta.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LaplaceDistribution",
  "LaplaceDistribution",
  ["mu", "beta"],
  sl.annotateFunction(function (_mu, _beta) {
    /* Statements */
    return _initializeSlots_3(_newLaplaceDistribution_0(), _mu, _beta);
  }, ["mu", "beta"]),
  "{ :mu :beta |\n\t\tnewLaplaceDistribution().initializeSlots(mu, beta)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "LaplaceDistribution",
  "LaplaceDistribution",
  ["mu", "beta"],
  sl.annotateFunction(function (_mu, _beta) {
    /* Statements */
    return _initializeSlots_3(_newLaplaceDistribution_0(), _mu, _beta);
  }, ["mu", "beta"]),
  "{ :mu :beta |\n\t\tnewLaplaceDistribution().initializeSlots(mu, beta)\n\t}",
);
