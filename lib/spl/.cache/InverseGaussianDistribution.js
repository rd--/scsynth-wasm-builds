_declareMethodList_3(
  ["@RandomNumberGenerator"],
  "InverseGaussianDistribution",
  [[
    ["inverseGaussianDistribution"],
    ["self", "mu", "lambda"],
    "eyA6c2VsZiA6bXUgOmxhbWJkYSB8CgkJbGV0IHYgPSBzZWxmLm5vcm1hbERpc3RyaWJ1dGlvbigwLCAxKTsKCQlsZXQgeSA9IHYgKiB2OwoJCWxldCB4ID0gbXUgKyAoKG11ICogbXUgKiB5KSAvICgyICogbGFtYmRhKSkgLSAoKG11IC8gKDIgKiBsYW1iZGEpKSAqICgoNCAqIG11ICogbGFtYmRhICogeSkgKyAobXUgKiBtdSAqIHkgKiB5KSkuc3FydCk7CgkJbGV0IHogPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQkoeiA8PSAobXUgLyAobXUgKyB4KSkpLmlmIHsKCQkJeAoJCX0gewoJCQkobXUgKiBtdSkgLyB4CgkJfQoJfQ==",
    sl.annotateFunction(function (_self, _mu, _lambda) {
      /* Statements */
      let _v = _normalDistribution_3(_self, 0n, 1n);
      let _y = _asterisk_2(_v, _v);
      let _x = _hyphenMinus_2(
        _plusSign_2(
          _mu,
          _solidus_2(
            _asterisk_2(_asterisk_2(_mu, _mu), _y),
            _asterisk_2(2n, _lambda),
          ),
        ),
        _asterisk_2(
          _solidus_2(_mu, _asterisk_2(2n, _lambda)),
          _sqrt_1(
            _plusSign_2(
              _asterisk_2(_asterisk_2(_asterisk_2(4n, _mu), _lambda), _y),
              _asterisk_2(_asterisk_2(_asterisk_2(_mu, _mu), _y), _y),
            ),
          ),
        ),
      );
      let _z = _nextRandomFloat_1(_self);
      return _if_3(
        _lessThanSignEqualsSign_2(_z, _solidus_2(_mu, _plusSign_2(_mu, _x))),
        sl.annotateFunction(function () {
          /* Statements */
          return _x;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_asterisk_2(_mu, _mu), _x);
        }, []),
      );
    }, ["self", "mu", "lambda"]),
  ]],
);
_declareType_6(
  "InverseGaussianDistribution",
  false,
  "InverseGaussianDistribution",
  ["@Object"],
  ["mu", "lambda"],
  null,
);
_declareMethodList_3(
  ["InverseGaussianDistribution"],
  "InverseGaussianDistribution",
  [[
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgbGFtYmRhID0gc2VsZi5sYW1iZGE7CgkJewoJCQlybmcuaW52ZXJzZUdhdXNzaWFuRGlzdHJpYnV0aW9uKG11LCBsYW1iZGEpCgkJfSAhIHNoYXBlCgl9",
    sl.annotateFunction(function (_self, _rng, _shape) {
      /* Statements */
      let _mu = _mu_1(_self);
      let _lambda = _lambda_1(_self);
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _inverseGaussianDistribution_3(_rng, _mu, _lambda);
        }, []),
        _shape,
      );
    }, ["self", "rng", "shape"]),
  ]],
);
_declareMethodList_3(["Float"], "InverseGaussianDistribution", [[
  ["InverseGaussianDistribution"],
  ["mu", "lambda"],
  "eyA6bXUgOmxhbWJkYSB8CgkJbmV3SW52ZXJzZUdhdXNzaWFuRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG11LCBsYW1iZGEpCgl9",
  sl.annotateFunction(function (_mu, _lambda) {
    /* Statements */
    return _initializeSlots_3(
      _newInverseGaussianDistribution_0(),
      _mu,
      _lambda,
    );
  }, ["mu", "lambda"]),
]]);
