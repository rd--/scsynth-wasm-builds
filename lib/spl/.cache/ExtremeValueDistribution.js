sl.addType(
  false,
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ExtremeValueDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "ExtremeValueDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "ExtremeValueDistribution",
);

sl.addMethodToExistingType(
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _exp_1(
        _hyphenMinus_1(
          _exp_1(_solidus_2(_hyphenMinus_1(_hyphenMinus_2(_x, _alpha)), _beta)),
        ),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\t((x - alpha).- / beta).exp.-.exp\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  "inverseCdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_p, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return -Infinity;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSignEqualsSign_2(_p, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return Infinity;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(
                _alpha,
                _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_p)))),
              );
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :p |\n\t\t\t(p <= 0).if {\n\t\t\t\t-Infinity\n\t\t\t} {\n\t\t\t\t(p >= 1).if {\n\t\t\t\t\tInfinity\n\t\t\t\t} {\n\t\t\t\t\talpha - (beta * p.log.-.log)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _z = _solidus_2(_hyphenMinus_2(_x, _alpha), _beta);
      return _asterisk_2(
        _solidus_2(1n, _beta),
        _exp_1(_hyphenMinus_1(_plusSign_2(_z, _exp_1(_hyphenMinus_1(_z))))),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{ :x |\n\t\t\tlet z = (x - alpha) / beta;\n\t\t\t(1 / beta)\t* (z + z.-.exp).-.exp\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_1(_rng);
        return _hyphenMinus_2(
          _alpha,
          _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_u)))),
        );
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\t{\n\t\t\tlet u = rng.nextRandomFloat;\n\t\t\talpha - (beta * u.log.-.log)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newExtremeValueDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewExtremeValueDistribution().initializeSlots(alpha, beta)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "ExtremeValueDistribution",
  "ExtremeValueDistribution",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newExtremeValueDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\tnewExtremeValueDistribution().initializeSlots(alpha, beta)\n\t}",
);
