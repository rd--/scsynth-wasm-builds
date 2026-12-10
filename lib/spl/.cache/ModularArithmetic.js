_declareMethodList_3(["Integer", "@SmallInteger"], "ModularArithmetic", [[
  ["modularDistance", "modDif"],
  ["i", "j", "m"],
  "eyA6aSA6aiA6bSB8CgkJbGV0IHAgPSBpICUgbTsKCQlsZXQgcSA9IGogJSBtOwoJCShwIC0gcSkuYWJzLm1pbihtIC0gKHAgLSBxKS5hYnMpCgl9",
  sl.annotateFunction(function (_i, _j, _m) {
    /* Statements */
    let _p = _percentSign_2(_i, _m);
    let _q = _percentSign_2(_j, _m);
    return _min_2(
      _abs_1(_hyphenMinus_2(_p, _q)),
      _hyphenMinus_2(_m, _abs_1(_hyphenMinus_2(_p, _q))),
    );
  }, ["i", "j", "m"]),
]]);
_declareMethodList_3(["List"], "ModularArithmetic", [[
  ["hasUniqueModularDistanceCounts"],
  ["a", "m", "n"],
  "eyA6YSA6bSA6biB8CgkJbiA+IDAgJiB7CgkJCWxldCBkID0gYS5tb2R1bGFyRGlzdGFuY2VNdWx0aXNldChtKTsKCQkJbGV0IGsgPSBkLnNvcnRlZENvdW50cy5rZXlzOwoJCQlrID0gW24sIG4gLSAxIC4uIDFdCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _m, _n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _modularDistanceMultiset_2(_a, _m);
        let _k = _keys_1(_sortedCounts_1(_d));
        return _equalsSign_2(_k, _listThenTo_3(_n, _hyphenMinus_2(_n, 1n), 1n));
      }, []),
    );
  }, ["a", "m", "n"]),
], [
  ["isErdosDeep"],
  ["a", "m"],
  "eyA6YSA6bSB8CgkJYS5oYXNVbmlxdWVNb2R1bGFyRGlzdGFuY2VDb3VudHMobSwgYS5zaXplIC0gMSkKCX0=",
  sl.annotateFunction(function (_a, _m) {
    /* Statements */
    return _hasUniqueModularDistanceCounts_3(
      _a,
      _m,
      _hyphenMinus_2(_size_1(_a), 1n),
    );
  }, ["a", "m"]),
], [
  ["isWinogradDeep"],
  ["a", "m"],
  "eyA6YSA6bSB8CgkJYS5oYXNVbmlxdWVNb2R1bGFyRGlzdGFuY2VDb3VudHMobSwgbSAvLyAyKQoJfQ==",
  sl.annotateFunction(function (_a, _m) {
    /* Statements */
    return _hasUniqueModularDistanceCounts_3(_a, _m, _solidusSolidus_2(_m, 2n));
  }, ["a", "m"]),
], [
  ["modularDistanceMultiset"],
  ["a", "m"],
  "eyA6YSA6bSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJbGV0IGQgPSBbXTsKCQlhLmRvIHsgOnAgfAoJCQlhLmRvIHsgOnEgfAoJCQkJKHAgPCBxKS5pZlRydWUgewoJCQkJCWQuYWRkIShwLm1vZHVsYXJEaXN0YW5jZShxLCBtKSkKCQkJCX0KCQkJfQoJCX07CgkJTXVsdGlzZXQoZCwgPT0pCgl9",
  sl.annotateFunction(function (_a, _m) {
    /* Statements */
    let _k = _size_1(_a);
    let _d = [];
    _do_2(
      _a,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _do_2(
          _a,
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _ifTrue_2(
              _lessThanSign_2(_p, _q),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_d, _modularDistance_3(_p, _q, _m));
              }, []),
            );
          }, ["q"]),
        );
      }, ["p"]),
    );
    return _Multiset_2(_d, _equalsSignEqualsSign_2);
  }, ["a", "m"]),
]]);
_declareMethodList_3(["@Collection"], "ModularArithmetic", [[
  ["isPerfectDifferenceSet"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJbGV0IGsgPSBzZWxmLnNpemUgLSAxOwoJCShtb2R1bHVzID0gKGsuc3F1YXJlICsgayArIDEpKSAmIHsKCQkJbGV0IGEgPSBzZWxmLnR1cGxlcygyKS5zZWxlY3QgeyA6dCB8IHRbMV0gIT0gdFsyXSB9OwoJCQlsZXQgYiA9IGEuY29sbGVjdCB7IDp0IHwgdFsxXSAtIHRbMl0gJSBtb2R1bHVzIH0uc29ydDsKCQkJYiA9IFsxIC4uIG1vZHVsdXMgLSAxXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _k = _hyphenMinus_2(_size_1(_self), 1n);
    return _ampersand_2(
      _equalsSign_2(_modulus, _plusSign_2(_plusSign_2(_square_1(_k), _k), 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _select_2(
          _tuples_2(_self, 2n),
          sl.annotateFunction(function (_t) {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_at_2(_t, 1n), _at_2(_t, 2n));
          }, ["t"]),
        );
        let _b = _sort_1(_collect_2(
          _a,
          sl.annotateFunction(function (_t) {
            /* Statements */
            return _percentSign_2(
              _hyphenMinus_2(_at_2(_t, 1n), _at_2(_t, 2n)),
              _modulus,
            );
          }, ["t"]),
        ));
        return _equalsSign_2(
          _b,
          _listRange_2(1n, _hyphenMinus_2(_modulus, 1n)),
        );
      }, []),
    );
  }, ["self", "modulus"]),
], [
  ["perfectDifferenceSetGraph"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJc2VsZi5pc1BlcmZlY3REaWZmZXJlbmNlU2V0KG1vZHVsdXMpLmlmIHsKCQkJbGV0IHYgPSBbMSAuLiBtb2R1bHVzXTsKCQkJbGV0IGUgPSB2LnR1cGxlcygyKS5zZWxlY3QgeyA6dCB8CgkJCQl0WzFdIDwgdFsyXSAmIHsKCQkJCQlsZXQgZCA9IHRbMV0gKyB0WzJdICUgbW9kdWx1czsKCQkJCQlzZWxmLmluY2x1ZGVzKGQpCgkJCQl9CgkJCX07CgkJCWxldCBnID0gR3JhcGgodiwgZSk7CgkJCS8qIGcudmVydGV4TGFiZWxzIDo9IHYgJSBtb2R1bHVzOyAqLwoJCQlnCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3BlcmZlY3REaWZmZXJlbmNlU2V0R3JhcGgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _if_3(
      _isPerfectDifferenceSet_2(_self, _modulus),
      sl.annotateFunction(function () {
        /* Statements */
        let _v = _listRange_2(1n, _modulus);
        let _e = _select_2(
          _tuples_2(_v, 2n),
          sl.annotateFunction(function (_t) {
            /* Statements */
            return _ampersand_2(
              _lessThanSign_2(_at_2(_t, 1n), _at_2(_t, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                let _d = _percentSign_2(
                  _plusSign_2(_at_2(_t, 1n), _at_2(_t, 2n)),
                  _modulus,
                );
                return _includes_2(_self, _d);
              }, []),
            );
          }, ["t"]),
        );
        let _g = _Graph_2(_v, _e);
        return _g;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "perfectDifferenceSetGraph");
      }, []),
    );
  }, ["self", "modulus"]),
]]);
