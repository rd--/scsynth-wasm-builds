_declareTrait_2("@ProbabilityDistribution", "ProbabilityDistribution");
_declareMethodList_3(["@ProbabilityDistribution"], "ProbabilityDistribution", [[
  ["cdf", "cumulativeDistributionFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2NkZicpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "cdf");
  },
], [
  ["cdf", "cumulativeDistributionFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuY2RmOwoJCWYoeCkKCX0=",
  function (_self, _x) {
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["cumulativeDistributionFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZGYKCX0=",
  function (_self) {
    return _cdf_1(_self);
  },
], [
  ["hazardFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaGF6YXJkRnVuY3Rpb247CgkJZih4KQoJfQ==",
  function (_self, _x) {
    let _f_1 = _hazardFunction_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["inverseCdf"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaW52ZXJzZUNkZjsKCQlmKHgpCgl9",
  function (_self, _x) {
    let _f_1 = _inverseCdf_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["inverseSurvivalFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaW52ZXJzZVN1cnZpdmFsRnVuY3Rpb247CgkJZih4KQoJfQ==",
  function (_self, _x) {
    let _f_1 = _inverseSurvivalFunction_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["pdf", "probabilityDensityFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3BkZicpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "pdf");
  },
], [
  ["pdf", "probabilityDensityFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYucGRmOwoJCWYoeCkKCX0=",
  function (_self, _x) {
    let _f_1 = _pdf_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["probabilityDensityFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZGYKCX0=",
  function (_self) {
    return _pdf_1(_self);
  },
], [
  ["quantileFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYucXVhbnRpbGVGdW5jdGlvbjsKCQlmKHgpCgl9",
  function (_self, _x) {
    let _f_1 = _quantileFunction_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["survivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHNlbGYuY2RmOwoJCXsgOnggfAoJCQkxIC0gZih4KQoJCX0KCX0=",
  function (_self) {
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return function (_x) {
      return _hyphenMinus_2(1n, _f_1(_x));
    };
  },
], [
  ["survivalFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuc3Vydml2YWxGdW5jdGlvbjsKCQlmKHgpCgl9",
  function (_self, _x) {
    let _f_1 = _survivalFunction_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
]]);
