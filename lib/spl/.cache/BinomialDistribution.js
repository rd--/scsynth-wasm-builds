sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "BinomialDistribution",
  "binomialDistribution",
  ["self", "n", "p"],
  sl.annotateFunction(function (_self, _n, _p) {
    /* Statements */
    let _answer = 0n;
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_1(_self);
        return _ifTrue_2(
          _lessThanSign_2(_u, _p),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSign_2(_answer, 1n);
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["self", "n", "p"]),
  "{ :self :n :p |\n\t\tlet answer = 0L;\n\t\tn.timesRepeat {\n\t\t\tlet u = self.nextRandomFloat;\n\t\t\t(u < p).ifTrue {\n\t\t\t\tanswer := answer + 1L\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.addType(
  false,
  "BinomialDistribution",
  "BinomialDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["n", "p"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BinomialDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BinomialDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "BinomialDistribution",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return sl.annotateFunction(function (_k) {
      /* Statements */
      return _sum_1(
        _collect_2(
          _to_2(0.0, _k),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _asterisk_2(
              _asterisk_2(_binomial_2(_n, _i), _circumflexAccent_2(_p, _i)),
              _circumflexAccent_2(
                _hyphenMinus_2(1.0, _p),
                _hyphenMinus_2(_n, _i),
              ),
            );
          }, ["i"]),
        ),
      );
    }, ["k"]);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.n;\n\t\tlet p = self.p;\n\t\t{ :k |\n\t\t\t0.0.to(k).collect { :i |\n\t\t\t\tn.binomial(i) * (p ^ i) * ((1.0 - p) ^ (n - i))\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "kurtosis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _plusSign_2(
      _hyphenMinus_2(1.0, _solidus_2(6.0, _n)),
      _solidus_2(
        1.0,
        _asterisk_2(_asterisk_2(_n, _p), _hyphenMinus_2(1.0, _p)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.n;\n\t\tlet p = self.p;\n\t\t1.0 - (6.0 / n) + (1.0 / (n * p * (1.0 - p)))\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_n_1(_self), _p_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.n * self.p\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return sl.annotateFunction(function (_k) {
      /* Statements */
      return _asterisk_2(
        _asterisk_2(_binomial_2(_n, _k), _circumflexAccent_2(_p, _k)),
        _circumflexAccent_2(_hyphenMinus_2(1.0, _p), _hyphenMinus_2(_n, _k)),
      );
    }, ["k"]);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.n;\n\t\tlet p = self.p;\n\t\t{ :k |\n\t\t\tn.binomial(k) * (p ^ k) * ((1.0 - p) ^ (n - k))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _binomialDistribution_3(_rng, _n, _p);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet n = self.n;\n\t\tlet p = self.p;\n\t\t{\n\t\t\trng.binomialDistribution(n, p)\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "skewness",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _solidus_2(
      _hyphenMinus_2(1.0, _asterisk_2(2.0, _p)),
      _sqrt_1(_asterisk_2(_asterisk_2(_n, _hyphenMinus_2(1.0, _p)), _p)),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.n;\n\t\tlet p = self.p;\n\t\t(1.0 - (2.0 * p)) / (n * (1.0 - p) * p).sqrt\n\t}",
);

sl.addMethodToExistingType(
  "BinomialDistribution",
  "BinomialDistribution",
  "standardDeviation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(
      _asterisk_2(
        _asterisk_2(_n_1(_self), _p_1(_self)),
        _hyphenMinus_2(1.0, _p_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.n * self.p * (1.0 - self.p)).sqrt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "BinomialDistribution",
  "BinomialDistribution",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _initializeSlots_3(_newBinomialDistribution_0(), _n, _p);
  }, ["n", "p"]),
  "{ :n :p |\n\t\tnewBinomialDistribution().initializeSlots(n, p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "BinomialDistribution",
  "BinomialDistribution",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _initializeSlots_3(_newBinomialDistribution_0(), _n, _p);
  }, ["n", "p"]),
  "{ :n :p |\n\t\tnewBinomialDistribution().initializeSlots(n, p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "BinomialDistribution",
  "BinomialDistribution",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _initializeSlots_3(_newBinomialDistribution_0(), _n, _p);
  }, ["n", "p"]),
  "{ :n :p |\n\t\tnewBinomialDistribution().initializeSlots(n, p)\n\t}",
);
