sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "SkewNormalDistribution",
  "skewNormalDistribution",
  ["self", "mu", "sigma", "alpha"],
  sl.annotateFunction(function (_self, _mu, _sigma, _alpha) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(_asterisk_2(_x, _sigma), _mu);
    }, ["x"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _u1 = _normalDistribution_3(_self, 0n, 1n);
    return _if_3(
      _equalsSign_2(_alpha, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_u1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u2 = _normalDistribution_3(_self, 0n, 1n);
        let __SplVar1 = _assertIsOfSize_2(
          [_max_2(_u1, _u2), _min_2(_u1, _u2)],
          2n,
        );
        let _u = _at_2(__SplVar1, 1n);
        let _v = _at_2(__SplVar1, 2n);
        return _if_3(
          _equalsSign_2(_alpha, -1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_v);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_alpha, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_u);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(
                  _solidus_2(
                    _plusSign_2(
                      _asterisk_2(_plusSign_2(1n, _alpha), _u),
                      _asterisk_2(_hyphenMinus_2(1n, _alpha), _v),
                    ),
                    _asterisk_2(
                      _sqrt_1(_plusSign_2(1n, _asterisk_2(_alpha, _alpha))),
                      _sqrt_1(2n),
                    ),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "mu", "sigma", "alpha"]),
  "{ :self :mu :sigma :alpha |\n\t\tlet f = { :x | x * sigma + mu };\n\t\tlet u1 = self.normalDistribution(0, 1);\n\t\t(alpha = 0).if {\n\t\t\tf(u1)\n\t\t} {\n\t\t\tlet u2 = self.normalDistribution(0, 1);\n\t\t\tlet [u, v] = [u1.max(u2), u1.min(u2)];\n\t\t\t(alpha = -1).if {\n\t\t\t\tf(v)\n\t\t\t} {\n\t\t\t\t(alpha = 1).if {\n\t\t\t\t\tf(u)\n\t\t\t\t} {\n\t\t\t\t\tf(\n\t\t\t\t\t\t(((1 + alpha) * u) + ((1 - alpha) * v))\n\t\t\t\t\t\t/\n\t\t\t\t\t\t((1 + (alpha * alpha)).sqrt * 2.sqrt)\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addType(
  false,
  "SkewNormalDistribution",
  "SkewNormalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma", "alpha"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SkewNormalDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SkewNormalDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "SkewNormalDistribution",
);

sl.addMethodToExistingType(
  "SkewNormalDistribution",
  "SkewNormalDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _alpha = _alpha_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _asterisk_2(
          _exp_1(
            _hyphenMinus_1(
              _solidus_2(
                _square_1(_hyphenMinus_2(_x, _mu)),
                _asterisk_2(2n, _square_1(_sigma)),
              ),
            ),
          ),
          _erfc_1(
            _hyphenMinus_1(
              _solidus_2(
                _asterisk_2(_alpha, _hyphenMinus_2(_x, _mu)),
                _asterisk_2(_sqrt_1(2n), _sigma),
              ),
            ),
          ),
        ),
        _asterisk_2(_sqrt_1(_pi_1(2n)), _sigma),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\tlet alpha = self.alpha;\n\t\t{ :x |\n\t\t\t(((x - mu).square / (2 * sigma.square)).-.exp * ((alpha * (x - mu)) / (2.sqrt * sigma)).-.erfc) / (2.pi.sqrt * sigma)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SkewNormalDistribution",
  "SkewNormalDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _alpha = _alpha_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _skewNormalDistribution_4(_rng, _mu, _sigma, _alpha);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet mu = self.mu;\n\t\tlet sigma = self.sigma;\n\t\tlet alpha = self.alpha;\n\t\t{\n\t\t\trng.skewNormalDistribution(mu, sigma, alpha)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SkewNormalDistribution",
  "SkewNormalDistribution",
  ["mu", "sigma", "alpha"],
  sl.annotateFunction(function (_mu, _sigma, _alpha) {
    /* Statements */
    return _initializeSlots_4(
      _newSkewNormalDistribution_0(),
      _mu,
      _sigma,
      _alpha,
    );
  }, ["mu", "sigma", "alpha"]),
  "{ :mu :sigma :alpha |\n\t\tnewSkewNormalDistribution().initializeSlots(mu, sigma, alpha)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "SkewNormalDistribution",
  "SkewNormalDistribution",
  ["mu", "sigma", "alpha"],
  sl.annotateFunction(function (_mu, _sigma, _alpha) {
    /* Statements */
    return _initializeSlots_4(
      _newSkewNormalDistribution_0(),
      _mu,
      _sigma,
      _alpha,
    );
  }, ["mu", "sigma", "alpha"]),
  "{ :mu :sigma :alpha |\n\t\tnewSkewNormalDistribution().initializeSlots(mu, sigma, alpha)\n\t}",
);
