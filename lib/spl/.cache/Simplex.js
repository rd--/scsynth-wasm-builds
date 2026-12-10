_declareType_6("Simplex", false, "Simplex", ["@Object", "@Equal"], [
  "coordinates",
], "List");
_declareMethodList_3(["Simplex"], "Simplex", [[
  ["content"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5jYXlsZXlNZW5nZXJEZXRlcm1pbmFudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cayleyMengerDeterminant_1(_coordinates_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Simplex", [[
  ["Simplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkU2ltcGxleChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedSimplex_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Simplex", [[
  ["kuhnTriangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGJhc2lzVmVjdG9yID0geyA6biA6bSB8CgkJCVsxTCAuLiBuXS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJKGVhY2ggPSBtKS5ib29sZQoJCQl9CgkJfTsKCQlsZXQgc2ltcGxleFZlY3RvciA9IHsgOnAgfAoJCQlsZXQgayA9IHAuc2l6ZTsKCQkJWwoJCQkJW0xpc3QoaywgMEwpXSwKCQkJCXAuY29sbGVjdCB7IDplYWNoIHwKCQkJCQliYXNpc1ZlY3RvcihrLCBlYWNoKQoJCQkJfQoJCQldLmNhdGVuYXRlLnByZWZpeFN1bQoJCX07CgkJWzFMIC4uIHNlbGZdLnBlcm11dGF0aW9ucy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnNpbXBsZXhWZWN0b3IKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _basisVector_2 = sl.annotateFunction(function (_n, _m) {
      /* Statements */
      return _collect_2(
        _listRange_2(1n, _n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _boole_1(_equalsSign_2(_each, _m));
        }, ["each"]),
      );
    }, ["n", "m"]);
    sl.splArityCheck(_basisVector_2, 2, "Initializer: _basisVector_2");
    let _simplexVector_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _k = _size_1(_p);
      return _prefixSum_1(
        _catenate_1([
          [_List_2(_k, 0n)],
          _collect_2(
            _p,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _basisVector_2(_k, _each);
            }, ["each"]),
          ),
        ]),
      );
    }, ["p"]);
    sl.splArityCheck(_simplexVector_1, 1, "Initializer: _simplexVector_1");
    return _collect_2(
      _permutations_1(_listRange_2(1n, _self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _simplexVector_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
]]);
