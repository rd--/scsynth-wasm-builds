sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "BernoulliDistribution",
  "bernoulliDistribution",
  ["self", "p"],
  sl.annotateFunction(function (_self, _p) {
    /* Statements */
    return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_self), _p));
  }, ["self", "p"]),
  "{ :self :p |\n\t\t(self.nextRandomFloat < p).boole\n\t}",
);

sl.addType(
  false,
  "BernoulliDistribution",
  "BernoulliDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["p"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BernoulliDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BernoulliDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "BernoulliDistribution",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(1n, _p_1(_self));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :x |\n\t\t\t(x < 0).if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\t(x < 1).if {\n\t\t\t\t\t1 - self.p\n\t\t\t\t} {\n\t\t\t\t\t1\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "kurtosis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _plusSign_2(
      3n,
      _solidus_2(_hyphenMinus_2(1n, _asterisk_2(6n, _v)), _v),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\tlet v = (1 - p) * p;\n\t\t3 + ((1 - (6 * v)) / v)\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _p_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.p\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "median",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_p_1(_self), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.p > 0.5).if {\n\t\t\t1\n\t\t} {\n\t\t\t0\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _p = _p_1(_self);
      return _if_3(
        _equalsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(1n, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _p;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :x |\n\t\t\tlet p = self.p;\n\t\t\t(x = 0).if {\n\t\t\t\t1 - p\n\t\t\t} {\n\t\t\t\t(x = 1).if {\n\t\t\t\t\tp\n\t\t\t\t} {\n\t\t\t\t\t0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _p = _p_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_rng), _p));
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet p = self.p;\n\t\t{\n\t\t\t(rng.nextRandomFloat < p).boole\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "skewness",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _solidus_2(_hyphenMinus_2(1n, _asterisk_2(2n, _p)), _sqrt_1(_v));
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\tlet v = (1 - p) * p;\n\t\t(1 - (2 * p)) / v.sqrt\n\t}",
);

sl.addMethodToExistingType(
  "BernoulliDistribution",
  "BernoulliDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _asterisk_2(_hyphenMinus_2(1n, _p), _p);
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\t(1 - p) * p\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "BernoulliDistribution",
  "BernoulliDistribution",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newBernoulliDistribution_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewBernoulliDistribution().initializeSlots(p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "BernoulliDistribution",
  "BernoulliDistribution",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newBernoulliDistribution_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewBernoulliDistribution().initializeSlots(p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "BernoulliDistribution",
  "BernoulliDistribution",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newBernoulliDistribution_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewBernoulliDistribution().initializeSlots(p)\n\t}",
);
