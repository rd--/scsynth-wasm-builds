sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "NoncentralBetaDistribution",
  "noncentralBetaDistribution",
  ["self", "alpha", "beta", "delta"],
  sl.annotateFunction(function (_self, _alpha, _beta, _delta) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_delta, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _betaDistribution_3(_self, _alpha, _beta);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _noncentralChiSquareDistribution_3(
          _self,
          _asterisk_2(2n, _alpha),
          _delta,
        );
        return _solidus_2(
          _x,
          _plusSign_2(_x, _gammaDistribution_3(_self, _beta, 2n)),
        );
      }, []),
    );
  }, ["self", "alpha", "beta", "delta"]),
  "{ :self :alpha :beta :delta |\n\t\t(delta = 0).if {\n\t\t\tself.betaDistribution(alpha, beta)\n\t\t} {\n\t\t\tlet x = self.noncentralChiSquareDistribution(2 * alpha, delta);\n\t\t\tx / (x + self.gammaDistribution(beta, 2))\n\t\t}\n\t}",
);

sl.addType(
  false,
  "NoncentralBetaDistribution",
  "NoncentralBetaDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "delta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "NoncentralBetaDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "NoncentralBetaDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "NoncentralBetaDistribution",
);

sl.addMethodToExistingType(
  "NoncentralBetaDistribution",
  "NoncentralBetaDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _delta = _delta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _noncentralBetaDistribution_4(_rng, _alpha, _beta, _delta);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\tlet delta = self.delta;\n\t\t{\n\t\t\trng.noncentralBetaDistribution(alpha, beta, delta)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "NoncentralBetaDistribution",
  "NoncentralBetaDistribution",
  ["alpha", "beta", "delta"],
  sl.annotateFunction(function (_alpha, _beta, _delta) {
    /* Statements */
    return _initializeSlots_4(
      _newNoncentralBetaDistribution_0(),
      _alpha,
      _beta,
      _delta,
    );
  }, ["alpha", "beta", "delta"]),
  "{ :alpha :beta :delta |\n\t\tnewNoncentralBetaDistribution().initializeSlots(alpha, beta, delta)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "NoncentralBetaDistribution",
  "NoncentralBetaDistribution",
  ["alpha", "beta", "delta"],
  sl.annotateFunction(function (_alpha, _beta, _delta) {
    /* Statements */
    return _initializeSlots_4(
      _newNoncentralBetaDistribution_0(),
      _alpha,
      _beta,
      _delta,
    );
  }, ["alpha", "beta", "delta"]),
  "{ :alpha :beta :delta |\n\t\tnewNoncentralBetaDistribution().initializeSlots(alpha, beta, delta)\n\t}",
);
