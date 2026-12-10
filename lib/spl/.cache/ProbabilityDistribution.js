_declareTrait_2("@ProbabilityDistribution", "ProbabilityDistribution");
_declareMethodList_3(["@ProbabilityDistribution"], "ProbabilityDistribution", [[
  ["cdf", "cumulativeDistributionFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2NkZicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "cdf");
  }, ["self"]),
], [
  ["cdf", "cumulativeDistributionFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuY2RmOwoJCWYoeCkKCX0=",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["cumulativeDistributionFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cdf_1(_self);
  }, ["self"]),
], [
  ["hazardFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaGF6YXJkRnVuY3Rpb247CgkJZih4KQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _hazardFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["inverseCdf"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaW52ZXJzZUNkZjsKCQlmKHgpCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _inverseCdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["inverseSurvivalFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuaW52ZXJzZVN1cnZpdmFsRnVuY3Rpb247CgkJZih4KQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _inverseSurvivalFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["pdf", "probabilityDensityFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3BkZicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "pdf");
  }, ["self"]),
], [
  ["pdf", "probabilityDensityFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYucGRmOwoJCWYoeCkKCX0=",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _pdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["probabilityDensityFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pdf_1(_self);
  }, ["self"]),
], [
  ["quantileFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYucXVhbnRpbGVGdW5jdGlvbjsKCQlmKHgpCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _quantileFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["survivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHNlbGYuY2RmOwoJCXsgOnggfAoJCQkxIC0gZih4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _hyphenMinus_2(1n, _f_1(_x));
    }, ["x"]);
  }, ["self"]),
], [
  ["survivalFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuc3Vydml2YWxGdW5jdGlvbjsKCQlmKHgpCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _survivalFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
]]);
