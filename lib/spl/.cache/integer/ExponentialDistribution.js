_declareMethodList_3(["@RandomNumberGenerator"], "ExponentialDistribution", [[
  ["exponentialDistribution"],
  ["self", "lambda"],
  "eyA6c2VsZiA6bGFtYmRhIHwKCQlsZXQgdSA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCSgxIC0gdSkubG9nIC8gbGFtYmRhLi0KCX0=",
  sl.annotateFunction(function (_self, _lambda) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _solidus_2(_log_1(_hyphenMinus_2(1n, _u)), _hyphenMinus_1(_lambda));
  }, ["self", "lambda"]),
]]);
_declareType_6(
  "ExponentialDistribution",
  false,
  "ExponentialDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["lambda"],
  null,
);
_declareMethodList_3(["ExponentialDistribution"], "ExponentialDistribution", [[
  ["beta"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSAvIHNlbGYubGFtYmRhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _lambda_1(_self));
  }, ["self"]),
], [
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsgOnggfAoJCQkoeCA+PSAwKS5pZiB7CgkJCQkxIC0gKC0xICogeCAqIGxhbWJkYSkuZXhwCgkJCX0gewoJCQkJMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1n,
            _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda)),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["hazardFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsgOnggfAoJCQkoeCA+PSAwKS5pZiB7CgkJCQlsYW1iZGEKCQkJfSB7CgkJCQkwCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _lambda;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["inverseCdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsgOnAgfAoJCQkocCA8IDEgJiB7IHAgPj0gMCB9KS5pZiB7CgkJCQktMSAqICgxIC0gcCkubG9nIC8gbGFtYmRhCgkJCX0gewoJCQkJSW5maW5pdHkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _lessThanSign_2(_p, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_p, 0n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(-1n, _log_1(_hyphenMinus_2(1n, _p))),
            _lambda,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return Infinity;
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["inverseSurvivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsgOnAgfAoJCQkocCA8PSAxICYgeyBwID49IDAgfSkuaWYgewoJCQkJLTEgKiAocC5sb2cgLyBsYW1iZGEpCgkJCX0gewoJCQkJKHAgPD0gMCkuaWYgewoJCQkJCUluZmluaXR5CgkJCQl9IHsKCQkJCQkwCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _lessThanSignEqualsSign_2(_p, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_p, 0n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(-1n, _solidus_2(_log_1(_p), _lambda));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_p, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return Infinity;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["kurtosis"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk5Cgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 9n;
  }, ["unused"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZXRhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beta_1(_self);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJMi5sb2cgLyBzZWxmLmxhbWJkYQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_log_1(2n), _lambda_1(_self));
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBsYW1iZGEgPSBzZWxmLmxhbWJkYTsKCQkJKHggPj0gMCkuaWYgewoJCQkJKC0xICogeCAqIGxhbWJkYSkuZXhwICogbGFtYmRhCgkJCX0gewoJCQkJMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _lambda = _lambda_1(_self);
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda)),
            _lambda,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["quantileFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6cSB8CgkJCSgoMSAtIHEpLmxvZyAvIHNlbGYubGFtYmRhKS5uZWdhdGUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_q) {
      /* Statements */
      return _negate_1(
        _solidus_2(_log_1(_hyphenMinus_2(1n, _q)), _lambda_1(_self)),
      );
    }, ["q"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsKCQkJcm5nLmV4cG9uZW50aWFsRGlzdHJpYnV0aW9uKGxhbWJkYSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exponentialDistribution_2(_rng, _lambda);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZXRhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beta_1(_self);
  }, ["self"]),
], [
  ["survivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxhbWJkYSA9IHNlbGYubGFtYmRhOwoJCXsgOnggfAoJCQkoeCA+PSAwKS5pZiB7CgkJCQkoLTEgKiB4ICogbGFtYmRhKS5leHAKCQkJfSB7CgkJCQkxCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSAvIHNlbGYubGFtYmRhLnNxdWFyZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _square_1(_lambda_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Symbol"],
  "ExponentialDistribution",
  [[
    ["ExponentialDistribution"],
    ["lambda"],
    "eyA6bGFtYmRhIHwKCQluZXdFeHBvbmVudGlhbERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhsYW1iZGEpCgl9",
    sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _initializeSlots_2(_newExponentialDistribution_0(), _lambda);
    }, ["lambda"]),
  ]],
);
