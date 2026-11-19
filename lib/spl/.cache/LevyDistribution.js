sl.addType(
  false,
  "LevyDistribution",
  "LevyDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LevyDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LevyDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "LevyDistribution",
);

sl.addMethodToExistingType(
  "LevyDistribution",
  "LevyDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _a = _sqrt_1(_solidus_2(_sigma, _pi_1(2n)));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _b = _exp_1(
        _negate_1(_solidus_2(_sigma, _asterisk_2(2n, _hyphenMinus_2(_x, _mu)))),
      );
      let _c = _circumflexAccent_2(_hyphenMinus_2(_x, _mu), _solidus_2(3n, 2n));
      return _asterisk_2(_a, _solidus_2(_b, _c));
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\tlet a = (sigma / 2.pi).sqrt;\n\t\t{ :x |\n\t\t\tlet b = (sigma / (2 * (x - mu))).negate.exp;\n\t\t\tlet c = (x - mu) ^ (3 / 2);\n\t\t\ta * (b / c)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "LevyDistribution",
  "LevyDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _f_1 = _inverseCdf_1(_NormalDistribution_2(0n, 1n));
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_3(_rng, 0n, 1n);
        return _plusSign_2(
          _solidus_2(
            _sigma,
            _square_1(_f_1(_hyphenMinus_2(1n, _solidus_2(_u, 2n)))),
          ),
          _mu,
        );
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\tlet f/1 = NormalDistribution(0, 1).inverseCdf;\n\t\t{\n\t\t\tlet u = rng.nextRandomFloat(0, 1);\n\t\t\t(sigma / f(1 - (u / 2)).square) + mu\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LevyDistribution",
  "LevyDistribution",
  ["mu", "sigma"],
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newLevyDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
  "{ :mu :sigma |\n\t\tnewLevyDistribution().initializeSlots(mu, sigma)\n\t}",
);
