_declareMethodList_3(["@RandomNumberGenerator"], "UniformDistribution", [[
  ["multivariateUniformDistribution"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IHUgPSB7IHNlbGYubmV4dFJhbmRvbUZsb2F0IH0gISBhLnNpemU7CgkJdSAqIChiIC0gYSkgKyBhCgl9",
  sl.annotateFunction(function (_self, _a, _b) {
    /* Statements */
    let _u = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _nextRandomFloat_1(_self);
      }, []),
      _size_1(_a),
    );
    return _plusSign_2(_asterisk_2(_u, _hyphenMinus_2(_b, _a)), _a);
  }, ["self", "a", "b"]),
], [
  ["uniformDistribution"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IHUgPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQl1ICogKGIgLSBhKSArIGEKCX0=",
  sl.annotateFunction(function (_self, _a, _b) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _plusSign_2(_asterisk_2(_u, _hyphenMinus_2(_b, _a)), _a);
  }, ["self", "a", "b"]),
]]);
_declareType_6(
  "UniformDistribution",
  false,
  "UniformDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["a", "b"],
  "Float",
);
_declareMethodList_3(["UniformDistribution"], "UniformDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJeyA6eCB8CgkJCSh4IDwgYSkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCSh4ID4gYikuaWYgewoJCQkJCTEKCQkJCX0gewoJCQkJCSh4IC0gYSkgLyAoYiAtIGEpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, _a),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSign_2(_x, _b),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(_hyphenMinus_2(_x, _a), _hyphenMinus_2(_b, _a));
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["dimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_a_1(_self));
  }, ["self"]),
], [
  ["entropy"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYiAtIHNlbGYuYSkubG9nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log_1(_hyphenMinus_2(_b_1(_self), _a_1(_self)));
  }, ["self"]),
], [
  ["excessKurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJNi81Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(6n, 5n);
  }, ["self"]),
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJOS81Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(9n, 5n);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYSArIHNlbGYuYikgLyAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_a_1(_self), _b_1(_self)), 2n);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYSArIHNlbGYuYikgLyAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_a_1(_self), _b_1(_self)), 2n);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJeyA6eCB8CgkJCXguaXNCZXR3ZWVuKGEsIGIpLmlmIHsKCQkJCTEgLyAoYiAtIGEpCgkJCX0gewoJCQkJMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isBetween_3(_x, _a, _b),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(1n, _hyphenMinus_2(_b, _a));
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
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJeyA6cSB8CgkJCShxIDwgMCkuaWYgewoJCQkJYQoJCQl9IHsKCQkJCShxID4gMSkuaWYgewoJCQkJCWIKCQkJCX0gewoJCQkJCShhICogKDEgLSBxKSkgKyAoYiAqIHEpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    return sl.annotateFunction(function (_q) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_q, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _a;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSign_2(_q, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _b;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _asterisk_2(_a, _hyphenMinus_2(1n, _q)),
                _asterisk_2(_b, _q),
              );
            }, []),
          );
        }, []),
      );
    }, ["q"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBhID0gc2VsZi5hOwoJCWxldCBiID0gc2VsZi5iOwoJCXsKCQkJci51bmlmb3JtRGlzdHJpYnV0aW9uKGEsIGIpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _uniformDistribution_3(_r, _a, _b);
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0n;
  }, ["self"]),
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YXJpYW5jZS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_variance_1(_self));
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYiAtIHNlbGYuYSkuc3F1YXJlIC8gMTIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_square_1(_hyphenMinus_2(_b_1(_self), _a_1(_self))), 12n);
  }, ["self"]),
]]);
_declareType_6(
  "MultivariateUniformDistribution",
  false,
  "UniformDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["a", "b"],
  "List",
);
_declareMethodList_3(
  ["MultivariateUniformDistribution"],
  "UniformDistribution",
  [[
    ["randomVariate"],
    ["self", "r", "shape"],
    "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBhID0gc2VsZi5hOwoJCWxldCBiID0gc2VsZi5iOwoJCXsKCQkJci5tdWx0aXZhcmlhdGVVbmlmb3JtRGlzdHJpYnV0aW9uKGEsIGIpCgkJfSAhIHNoYXBlCgl9",
    sl.annotateFunction(function (_self, _r, _shape) {
      /* Statements */
      let _a = _a_1(_self);
      let _b = _b_1(_self);
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _multivariateUniformDistribution_3(_r, _a, _b);
        }, []),
        _shape,
      );
    }, ["self", "r", "shape"]),
  ]],
);
_declareMethodList_3(["Float"], "UniformDistribution", [[
  ["UniformDistribution"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJdW5jaGVja2VkVW5pZm9ybURpc3RyaWJ1dGlvbihhLCBiKQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _uncheckedUniformDistribution_2(_a, _b);
  }, ["a", "b"]),
]]);
_declareMethodList_3(["List"], "UniformDistribution", [[
  ["MultivariateUniformDistribution"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJdW5jaGVja2VkTXVsdGl2YXJpYXRlVW5pZm9ybURpc3RyaWJ1dGlvbihhLCBiKQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _uncheckedMultivariateUniformDistribution_2(_a, _b);
  }, ["a", "b"]),
]]);
