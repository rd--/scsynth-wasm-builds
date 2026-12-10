_declareType_6("TelegraphProcess", false, "TelegraphProcess", ["@Object"], [
  "mu",
], "Float");
_declareMethodList_3(["TelegraphProcess"], "TelegraphProcess", [[
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgW3RNaW4sIHRNYXgsIGR0XSA9IHQ7CgkJbGV0IHRzID0gW3RNaW4sIHRNaW4gKyBkdCAuLiB0TWF4XTsKCQlsZXQgayA9IHRzLnNpemU7CgkJVGVtcG9yYWxEYXRhKAoJCQl7CgkJCQlsZXQgYSA9IDE7CgkJCQlsZXQgZSA9IHIuZXhwb25lbnRpYWxEaXN0cmlidXRpb24obXUpOwoJCQkJWwoJCQkJCXRzLAoJCQkJCXRzLmNvbGxlY3QgeyA6dCB8CgkJCQkJCSh0ID49IGUpLmlmVHJ1ZSB7CgkJCQkJCQlhIDo9IGEubmVnYXRlOwoJCQkJCQkJZSA6PSBlICsgci5leHBvbmVudGlhbERpc3RyaWJ1dGlvbihtdSkKCQkJCQkJfTsKCQkJCQkJYQoJCQkJCX0KCQkJCV0udHJhbnNwb3NlCgkJCX0gISBuCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let _mu = _mu_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_t, 3n);
    let _tMin = _at_2(__SplVar1, 1n);
    let _tMax = _at_2(__SplVar1, 2n);
    let _dt = _at_2(__SplVar1, 3n);
    let _ts = _listThenTo_3(_tMin, _plusSign_2(_tMin, _dt), _tMax);
    let _k = _size_1(_ts);
    return _TemporalData_1(_exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _a = 1n;
        let _e = _exponentialDistribution_2(_r, _mu);
        return _transpose_1([
          _ts,
          _collect_2(
            _ts,
            sl.annotateFunction(function (_t) {
              /* Statements */
              _ifTrue_2(
                _greaterThanSignEqualsSign_2(_t, _e),
                sl.annotateFunction(function () {
                  /* Statements */
                  _a = _negate_1(_a);
                  return _e = _plusSign_2(
                    _e,
                    _exponentialDistribution_2(_r, _mu),
                  );
                }, []),
              );
              return _a;
            }, ["t"]),
          ),
        ]);
      }, []),
      _n,
    ));
  }, ["self", "r", "t", "n"]),
]]);
_declareMethodList_3(["Float"], "TelegraphProcess", [[
  ["TelegraphProcess"],
  ["mu"],
  "eyA6bXUgfAoJCXVuY2hlY2tlZFRlbGVncmFwaFByb2Nlc3MobXUpCgl9",
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _uncheckedTelegraphProcess_1(_mu);
  }, ["mu"]),
]]);
