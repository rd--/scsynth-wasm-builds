sl.addType(
  false,
  "LogNormalDistribution",
  "LogNormalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LogNormalDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LogNormalDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "LogNormalDistribution",
);

sl.addMethodToExistingType(
  "LogNormalDistribution",
  "LogNormalDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSign_2(_x, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isFinite_1(_x);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          let _d = _solidus_2(_hyphenMinus_2(_log_1(_x), _mu), _sigma);
          return _solidus_2(
            _exp_1(_asterisk_2(_asterisk_2(-0.5, _d), _d)),
            _asterisk_2(_asterisk_2(_x, _sqrt_1(_pi_1(2n))), _sigma),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\t{ :x |\n\t\t\t(x > 0 & { x.isFinite }).if {\n\t\t\t\tlet d = (x.log - mu) / sigma;\n\t\t\t\t(-0.5 * d * d).exp / (x * 2.pi.sqrt * sigma)\n\t\t\t} {\n\t\t\t\t0.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "LogNormalDistribution",
  "LogNormalDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exp_1(_normalDistribution_3(_rng, _mu, _sigma));
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\t{\n\t\t\trng.normalDistribution(mu, sigma).exp\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "LogNormalDistribution",
  "LogNormalDistribution",
  ["mu", "sigma"],
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newLogNormalDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
  "{ :mu :sigma |\n\t\tnewLogNormalDistribution().initializeSlots(mu, sigma)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "LogNormalDistribution",
  "LogNormalDistribution",
  ["mu", "sigma"],
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newLogNormalDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
  "{ :mu :sigma |\n\t\tnewLogNormalDistribution().initializeSlots(mu, sigma)\n\t}",
);
