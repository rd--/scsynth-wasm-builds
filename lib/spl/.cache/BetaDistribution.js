sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "BetaDistribution",
  "betaDistribution",
  ["self", "alpha", "beta"],
  sl.annotateFunction(function (_self, _alpha, _beta) {
    /* Statements */
    let _x = _gammaDistribution_3(_self, _alpha, 1.0);
    let _y = _gammaDistribution_3(_self, _beta, 1.0);
    return _solidus_2(_x, _plusSign_2(_x, _y));
  }, ["self", "alpha", "beta"]),
  "{ :self :alpha :beta |\n\t\tlet x = self.gammaDistribution(alpha, 1.0);\n\t\tlet y = self.gammaDistribution(beta, 1.0);\n\t\tx / (x + y)\n\t}",
);

sl.addType(
  false,
  "BetaDistribution",
  "BetaDistribution",
  ["@Object", "@Store", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BetaDistribution",
);

sl.copyTraitMethodsToType(
  "@Store",
  "BetaDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BetaDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "BetaDistribution",
);

sl.addMethodToExistingType(
  "BetaDistribution",
  "BetaDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _betaRegularized_3(_x, _alpha, _beta);
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\tx.betaRegularized(alpha, beta)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BetaDistribution",
  "BetaDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _solidus_2(_alpha, _plusSign_2(_alpha, _beta));
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\talpha / (alpha + beta)\n\t}",
);

sl.addMethodToExistingType(
  "BetaDistribution",
  "BetaDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isBetween_3(_x, 0.0, 1.0),
        sl.annotateFunction(function () {
          /* Statements */
          let _b = _solidus_2(
            _asterisk_2(_gamma_1(_alpha), _gamma_1(_beta)),
            _gamma_1(_plusSign_2(_alpha, _beta)),
          );
          return _solidus_2(
            _asterisk_2(
              _circumflexAccent_2(_x, _hyphenMinus_2(_alpha, 1.0)),
              _circumflexAccent_2(
                _hyphenMinus_2(1.0, _x),
                _hyphenMinus_2(_beta, 1.0),
              ),
            ),
            _b,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\tx.isBetween(0.0, 1.0).if {\n\t\t\t\tlet b = (alpha.gamma * beta.gamma) / (alpha + beta).gamma;\n\t\t\t\t((x ^ (alpha - 1.0)) * ((1.0 - x) ^ (beta - 1.0))) / b\n\t\t\t} {\n\t\t\t\t0.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BetaDistribution",
  "BetaDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _betaDistribution_3(_rng, _alpha, _beta);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{\n\t\t\trng.betaDistribution(alpha, beta)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "BetaDistribution",
  "BetaDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newBetaDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewBetaDistribution().initializeSlots(alpha, beta)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "BetaDistribution",
  "BetaDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newBetaDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewBetaDistribution().initializeSlots(alpha, beta)\n\t}",
);
