_declareType_6("FRatioDistribution", false, "FRatioDistribution", ["@Object"], [
  "n",
  "m",
], null);
_declareMethodList_3(["FRatioDistribution"], "FRatioDistribution", [[
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBuID0gQ2hpU3F1YXJlRGlzdHJpYnV0aW9uKHNlbGYubikucmFuZG9tVmFyaWF0ZShyLCBzaGFwZSk7CgkJbGV0IGQgPSBDaGlTcXVhcmVEaXN0cmlidXRpb24oc2VsZi5tKS5yYW5kb21WYXJpYXRlKHIsIHNoYXBlKTsKCQkobiAvIGQpICogKHNlbGYubSAvIHNlbGYubikKCX0=",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _n = _randomVariate_3(
      _ChiSquareDistribution_1(_n_1(_self)),
      _r,
      _shape,
    );
    let _d = _randomVariate_3(
      _ChiSquareDistribution_1(_m_1(_self)),
      _r,
      _shape,
    );
    return _asterisk_2(
      _solidus_2(_n, _d),
      _solidus_2(_m_1(_self), _n_1(_self)),
    );
  }, ["self", "r", "shape"]),
]]);
_declareMethodList_3(["Float"], "FRatioDistribution", [[
  ["FRatioDistribution"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbmV3RlJhdGlvRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG4sIG0pCgl9",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _initializeSlots_3(_newFRatioDistribution_0(), _n, _m);
  }, ["n", "m"]),
]]);
