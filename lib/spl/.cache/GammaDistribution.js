sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "GammaDistribution",
  "chiSquareistribution",
  ["self", "nu"],
  sl.annotateFunction(function (_self, _nu) {
    /* Statements */
    return _gammaDistribution_3(_self, _solidus_2(_nu, 2.0), 2.0);
  }, ["self", "nu"]),
  "{ :self :nu |\n\t\tself.gammaDistribution(nu / 2.0, 2.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "GammaDistribution",
  "gammaDistribution",
  ["self", "alpha", "beta"],
  sl.annotateFunction(function (_self, _alpha, _beta) {
    /* Statements */
    let _a = null;
    let _aFix = null;
    _if_3(
      _lessThanSign_2(_alpha, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _plusSign_2(_alpha, 1.0);
        return _aFix = _circumflexAccent_2(
          _nextRandomFloat_1(_self),
          _solidus_2(1.0, _alpha),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _alpha;
        return _aFix = 1.0;
      }, []),
    );
    let _d = _hyphenMinus_2(_a, _solidus_2(1.0, 3.0));
    let _c = _solidus_2(1.0, _sqrt_1(_asterisk_2(9.0, _d)));
    let _u = null;
    let _v = null;
    let _x = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _doWhileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _x = _normalDistribution_3(_self, 0.0, 1.0);
            return _v = _plusSign_2(1.0, _asterisk_2(_c, _x));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_v, 0.0);
          }, []),
        );
        _v = _asterisk_2(_asterisk_2(_v, _v), _v);
        _x = _asterisk_2(_x, _x);
        return _u = _nextRandomFloat_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSignEqualsSign_2(
            _u,
            _hyphenMinus_2(1.0, _asterisk_2(_asterisk_2(0.0331, _x), _x)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _log_1(_u),
              _plusSign_2(
                _asterisk_2(0.5, _x),
                _asterisk_2(
                  _d,
                  _plusSign_2(_hyphenMinus_2(1.0, _v), _log_1(_v)),
                ),
              ),
            );
          }, []),
        );
      }, []),
    );
    return _asterisk_2(_asterisk_2(_asterisk_2(_aFix, _d), _v), _beta);
  }, ["self", "alpha", "beta"]),
  "{ :self :alpha :beta |\n\t\tlet a = nil;\n\t\tlet aFix = nil;\n\t\t(alpha < 1.0).if {\n\t\t\ta := alpha + 1.0;\n\t\t\taFix := self.nextRandomFloat ^ (1.0 / alpha)\n\t\t} {\n\t\t\ta := alpha;\n\t\t\taFix := 1.0\n\t\t};\n\t\tlet d = a - (1.0 / 3.0);\n\t\tlet c = 1.0 / (9.0 * d).sqrt;\n\t\tlet u = nil;\n\t\tlet v = nil;\n\t\tlet x = nil;\n\t\t{\n\t\t\t{\n\t\t\t\tx := self.normalDistribution(0.0, 1.0);\n\t\t\t\tv := 1.0 + (c * x)\n\t\t\t}.doWhileTrue {\n\t\t\t\tv <= 0.0\n\t\t\t};\n\t\t\tv := v * v * v;\n\t\t\tx := x * x;\n\t\t\tu := self.nextRandomFloat\n\t\t}.doWhileTrue {\n\t\t\tu >= (1.0 - (0.0331 * x * x)) | {\n\t\t\t\tu.log >= ((0.5 * x) + (d * (1.0 - v + v.log)))\n\t\t\t}\n\t\t};\n\t\taFix * d * v * beta\n\t}",
);

sl.addType(
  false,
  "GammaDistribution",
  "GammaDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "GammaDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "GammaDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "GammaDistribution",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _lowerIncompleteGamma_2(_solidus_2(_x, _beta), _alpha);
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\t(x / beta).lowerIncompleteGamma(alpha)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_alpha_1(_self), _beta_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.alpha * self.beta\n\t}",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return _solidus_2(
        _asterisk_2(
          _asterisk_2(
            _exp_1(_hyphenMinus_1(_solidus_2(_x, _beta))),
            _circumflexAccent_2(_x, _hyphenMinus_2(_alpha, 1n)),
          ),
          _circumflexAccent_2(_beta, _hyphenMinus_1(_alpha)),
        ),
        _gamma_1(_alpha),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :x |\n\t\t\tlet alpha = self.alpha;\n\t\t\tlet beta = self.beta;\n\t\t\t((x / beta).-.exp * (x ^ (alpha - 1)) * (beta ^ alpha.-)) / alpha.gamma\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _gammaDistribution_3(_rng, _alpha, _beta);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{\n\t\t\trng.gammaDistribution(alpha, beta)\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "survivalFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _upperIncompleteGamma_2(
      _solidus_2(_x, _beta_1(_self)),
      _alpha_1(_self),
    );
  }, ["self", "x"]),
  "{ :self :x |\n\t\t(x / self.beta).upperIncompleteGamma(self.alpha)\n\t}",
);

sl.addMethodToExistingType(
  "GammaDistribution",
  "GammaDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_alpha_1(_self), _square_1(_beta_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.alpha * self.beta.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GammaDistribution",
  "ChiSquareDistribution",
  ["nu"],
  sl.annotateFunction(function (_nu) {
    /* Statements */
    return _initializeSlots_3(
      _newGammaDistribution_0(),
      _solidus_2(_nu, 2n),
      2n,
    );
  }, ["nu"]),
  "{ :nu |\n\t\tnewGammaDistribution().initializeSlots(nu / 2, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "GammaDistribution",
  "ChiSquareDistribution",
  ["nu"],
  sl.annotateFunction(function (_nu) {
    /* Statements */
    return _initializeSlots_3(
      _newGammaDistribution_0(),
      _solidus_2(_nu, 2n),
      2n,
    );
  }, ["nu"]),
  "{ :nu |\n\t\tnewGammaDistribution().initializeSlots(nu / 2, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GammaDistribution",
  "GammaDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newGammaDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewGammaDistribution().initializeSlots(alpha, beta)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "GammaDistribution",
  "GammaDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newGammaDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewGammaDistribution().initializeSlots(alpha, beta)\n\t}",
);
