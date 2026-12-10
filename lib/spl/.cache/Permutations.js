_declareType_6(
  "Permutation",
  false,
  "Permutations",
  ["@Object", "@Store", "@Equal"],
  ["cycles", "degree"],
  "List",
);
_declareMethodList_3(["Permutation"], "Permutations", [[
  ["Permutation", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["applyPermutation"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlsZXQgbGVuZ3RoID0gYVNlcXVlbmNlLnNpemU7CgkJc2VsZi5pc0lkZW50aXR5LmlmIHsKCQkJYVNlcXVlbmNlCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBMaXN0KGxlbmd0aCwgbmlsKTsKCQkJbGV0IGluZGljZXMgPSBzZWxmLmxpc3QobGVuZ3RoKTsKCQkJMUwudG9EbyhsZW5ndGgpIHsgOmkgfAoJCQkJYW5zd2VyW2luZGljZXNbaV1dIDo9IGFTZXF1ZW5jZVtpXQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _length = _size_1(_aSequence);
    return _if_3(
      _isIdentity_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aSequence;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_length, null);
        let _indices = _list_2(_self, _length);
        _toDo_3(
          1n,
          _length,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _putInPlace_3(
              _answer,
              _at_2(_indices, _i),
              _at_2(_aSequence, _i),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["self", "aSequence"]),
], [
  ["ascents"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBwID0gc2VsZi5saXN0OwoJCWxldCBrID0gcC5zaXplOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxTC50b0RvKGsgLSAxTCkgeyA6aSB8CgkJCWFGdW5jdGlvbihwW2ldLCBwW2kgKyAxTF0pLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShpKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _p = _list_1(_self);
    let _k = _size_1(_p);
    let _answer = [];
    _toDo_3(
      1n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_2(_at_2(_p, _i), _at_2(_p, _plusSign_2(_i, 1n))),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _i);
          }, []),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "aFunction/2"]),
], [
  ["ascents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NlbnRzKGlzTGVzcy8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ascents_2(_self, _isLess_2);
  }, ["self"]),
], [
  ["completeCycles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5wZXJtdXRhdGlvbkxpc3QKCQkucGVybXV0YXRpb25MaXN0VG9QZXJtdXRhdGlvbkN5Y2xlcyhmYWxzZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _permutationListToPermutationCycles_2(
      _permutationList_1(_self),
      false,
    );
  }, ["self"]),
], [
  ["decreasingRuns"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5zKGlzR3JlYXRlci8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runs_2(_self, _isGreater_2);
  }, ["self"]),
], [
  ["descents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NlbnRzKGlzR3JlYXRlci8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ascents_2(_self, _isGreater_2);
  }, ["self"]),
], [
  ["dictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGljdGlvbmFyeSgKCQkJMUwudG9Db2xsZWN0KHNlbGYuZGVncmVlKSB7IDppIHwKCQkJCWkgLT4gc2VsZi5pbWFnZShpKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Dictionary_1(
      _toCollect_3(
        1n,
        _degree_1(_self),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2(_i, _image_2(_self, _i));
        }, ["i"]),
      ),
    );
  }, ["self"]),
], [
  ["fixedPoints", "permutationFixedPoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN1cHBvcnQgPSBTZXQoc2VsZi5zdXBwb3J0LCA9KTsKCQlsZXQgYW5zd2VyID0gW107CgkJMUwudG9EbyhzZWxmLmRlZ3JlZSkgeyA6ZWFjaCB8CgkJCXN1cHBvcnQuaW5jbHVkZXMoZWFjaCkuaWZGYWxzZSB7CgkJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _support = _Set_2(_support_1(_self), _equalsSign_2);
    let _answer = [];
    _toDo_3(
      1n,
      _degree_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifFalse_2(
          _includes_2(_support, _each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGwgPSBzZWxmLmxpc3Q7CgkJbGV0IGkgPSBzZWxmLmludmVyc2lvbnM7CgkJbGV0IGUgPSBpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWwuYXRBbGwoZWFjaCkKCQl9OwoJCWxldCB2ID0gc2VsZi5kZWdyZWUuaW90YTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _l = _list_1(_self);
    let _i = _inversions_1(_self);
    let _e = _collect_2(
      _i,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atAll_2(_l, _each);
      }, ["each"]),
    );
    let _v = _iota_1(_degree_1(_self));
    return _Graph_2(_v, _e);
  }, ["self"]),
], [
  ["hasPattern"],
  ["self", "pattern"],
  "eyA6c2VsZiA6cGF0dGVybiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBsaXN0ID0gc2VsZi5saXN0OwoJCQlsaXN0LnN1YnNlcXVlbmNlc0RvIHsgOmVhY2ggfAoJCQkJKGVhY2gucmVkdWNlZFBlcm11dGF0aW9uID0gcGF0dGVybikuaWZUcnVlIHsKCQkJCQl0cnVlLnJldHVybgoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _pattern) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _list = _list_1(_self);
      _subsequencesDo_2(
        _list,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_reducedPermutation_1(_each), _pattern),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(true);
            }, []),
          );
        }, ["each"]),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "pattern"]),
], [
  ["image"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJc2VsZi5jeWNsZXMuZG8geyA6ZWFjaCB8CgkJCQlsZXQgaSA9IGVhY2guaW5kZXhPZihhbkludGVnZXIpOwoJCQkJKGkgPiAwTCkuaWZUcnVlIHsKCQkJCQllYWNoLmF0V3JhcChpICsgMUwpLnJldHVybgoJCQkJfQoJCQl9OwoJCQlJbnRlZ2VyKGFuSW50ZWdlcikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _do_2(
        _cycles_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _i = _indexOf_2(_each, _anInteger);
          return _ifTrue_2(
            _greaterThanSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_atWrap_2(_each, _plusSign_2(_i, 1n)));
            }, []),
          );
        }, ["each"]),
      );
      return _Integer_1(_anInteger);
    }, ["return/1"]));
  }, ["self", "anInteger"]),
], [
  ["inversePermutation", "inverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5yZXZlcnNlCgkJfS5jeWNsZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cycles_1(
      _collect_2(
        _cycles_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _reverse_1(_each);
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["inversionVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpc3Q7CgkJbGV0IG4gPSBsaXN0LnNpemU7CgkJbGV0IGFuc3dlciA9IExpc3QobiwgbmlsKTsKCQkxTC50b0RvKG4pIHsgOmkgfAoJCQlsZXQgaiA9IGxpc3QuaW5kZXhPZihpKTsKCQkJbGV0IGMgPSAwTDsKCQkJMUwudG9EbyhqKSB7IDprIHwKCQkJCShsaXN0W2tdID4gaSkuaWZUcnVlIHsKCQkJCQljIDo9IGMgKyAxTAoJCQkJfQoJCQl9OwoJCQlhbnN3ZXJbaV0gOj0gYwoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _list_1(_self);
    let _n = _size_1(_list);
    let _answer = _List_2(_n, null);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _indexOf_2(_list, _i);
        let _c = 0n;
        _toDo_3(
          1n,
          _j,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _ifTrue_2(
              _greaterThanSign_2(_at_2(_list, _k), _i),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _plusSign_2(_c, 1n);
              }, []),
            );
          }, ["k"]),
        );
        return _putInPlace_3(_answer, _i, _c);
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["inversions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpc3Q7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvRG8obGlzdC5zaXplKSB7IDpqIHwKCQkJbGV0IGUgPSBsaXN0W2pdOwoJCQkxTC50b0RvKGogLSAxTCkgeyA6aSB8CgkJCQkobGlzdFtpXSA+IGUpLmlmVHJ1ZSB7CgkJCQkJYW5zd2VyLmFkZCEoW2kgal0pCgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _list_1(_self);
    let _answer = [];
    _toDo_3(
      1n,
      _size_1(_list),
      sl.annotateFunction(function (_j) {
        /* Statements */
        let _e = _at_2(_list, _j);
        return _toDo_3(
          1n,
          _hyphenMinus_2(_j, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _ifTrue_2(
              _greaterThanSign_2(_at_2(_list, _i), _e),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, [_i, _j]);
              }, []),
            );
          }, ["i"]),
        );
      }, ["j"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["isCyclic", "isCyclicPermutation"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYyA9IHNlbGYuY3ljbGVzOwoJCShjLnNpemUgPSAxTCkgJiB7CgkJCWNbMUxdLnNpemUgPSBhbkludGVnZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _c = _cycles_1(_self);
    return _ampersand_2(
      _equalsSign_2(_size_1(_c), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_size_1(_at_2(_c, 1n)), _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["isDerangement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdXBwb3J0LnNpemUgPSBzZWxmLmRlZ3JlZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_support_1(_self)), _degree_1(_self));
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUGVybXV0YXRpb24gJiB7CgkJCWlzRXF1YWxPbihzZWxmLCBhbk9iamVjdCwgY3ljbGVzLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isPermutation_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualOn_3(_self, _anObject, _cycles_1);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["isIdentity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMuaXNFbXB0eQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_cycles_1(_self));
  }, ["self"]),
], [
  ["isInvolution"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaC5zaXplIDw9IDJMCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _cycles_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _lessThanSignEqualsSign_2(_size_1(_each), 2n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isRotation", "isRotationPermutation"],
  ["p"],
  "eyA6cCB8CgkJbGV0IGkgPSBwLnBlcm11dGF0aW9uTWF4OwoJCWxldCBqID0gcC5wZXJtdXRhdGlvbkxlbmd0aDsKCQkoaSA9IGopICYgewoJCQlwLmxpc3QuaXNSb3RhdGlvbihbMUwgLi4gaV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _i = _permutationMax_1(_p);
    let _j = _permutationLength_1(_p);
    return _ampersand_2(
      _equalsSign_2(_i, _j),
      sl.annotateFunction(function () {
        /* Statements */
        return _isRotation_2(_list_1(_p), _listRange_2(1n, _i));
      }, []),
    );
  }, ["p"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPSBhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["leftActionProduct"],
  ["self", "aPermutation"],
  "eyA6c2VsZiA6YVBlcm11dGF0aW9uIHwKCQlhUGVybXV0YXRpb24gKiBzZWxmCgl9",
  sl.annotateFunction(function (_self, _aPermutation) {
    /* Statements */
    return _asterisk_2(_aPermutation, _self);
  }, ["self", "aPermutation"]),
], [
  ["leftInversionCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpc3Q7CgkJbGV0IG4gPSBsaXN0LnNpemU7CgkJbGV0IGFuc3dlciA9IExpc3QobiwgbmlsKTsKCQkxTC50b0RvKG4pIHsgOmkgfAoJCQlsZXQgYyA9IDBMOwoJCQkxTC50b0RvKGkpIHsgOmsgfAoJCQkJKGxpc3Rba10gPiBsaXN0W2ldKS5pZlRydWUgewoJCQkJCWMgOj0gYyArIDFMCgkJCQl9CgkJCX07CgkJCWFuc3dlcltpXSA6PSBjCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _list_1(_self);
    let _n = _size_1(_list);
    let _answer = _List_2(_n, null);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _c = 0n;
        _toDo_3(
          1n,
          _i,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _ifTrue_2(
              _greaterThanSign_2(_at_2(_list, _k), _at_2(_list, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _plusSign_2(_c, 1n);
              }, []),
            );
          }, ["k"]),
        );
        return _putInPlace_3(_answer, _i, _c);
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["length", "permutationLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdXBwb3J0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_support_1(_self));
  }, ["self"]),
], [
  ["list", "permutationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXN0KHNlbGYuZGVncmVlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _list_2(_self, _degree_1(_self));
  }, ["self"]),
], [
  ["list", "permutationList"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmN5Y2xlcy5wZXJtdXRhdGlvbkN5Y2xlc1RvUGVybXV0YXRpb25MaXN0KGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _permutationCyclesToPermutationList_2(_cycles_1(_self), _anInteger);
  }, ["self", "anInteger"]),
], [
  ["majorIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXNjZW50cy5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_descents_1(_self));
  }, ["self"]),
], [
  ["matrix"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgbGlzdCA9IHNlbGYubGlzdChhbkludGVnZXIpOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsaXN0LmRvIHsgOmVhY2ggfAoJCQlsZXQgcm93ID0gTGlzdChhbkludGVnZXIsIDBMKTsKCQkJcm93W2VhY2hdIDo9IDFMOwoJCQlhbnN3ZXIuYWRkIShyb3cpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _list = _list_2(_self, _anInteger);
    let _answer = [];
    _do_2(
      _list,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _row = _List_2(_anInteger, 0n);
        _putInPlace_3(_row, _each, 1n);
        return _addInPlace_2(_answer, _row);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "anInteger"]),
], [
  ["matrix", "permutationMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRyaXgoc2VsZi5kZWdyZWUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrix_2(_self, _degree_1(_self));
  }, ["self"]),
], [
  ["max", "permutationMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lkZW50aXR5LmlmIHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5zdXBwb3J0Lm1heAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentity_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_support_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["min", "permutationMin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lkZW50aXR5LmlmIHsKCQkJSW5maW5pdHkKCQl9IHsKCQkJc2VsZi5zdXBwb3J0Lm1pbgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentity_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _min_1(_support_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["order", "permutationOrder"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lkZW50aXR5LmlmIHsKCQkJMUwKCQl9IHsKCQkJc2VsZi5jeWNsZXMuY29sbGVjdChzaXplLzEpLmxjbQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentity_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_1(_collect_2(_cycles_1(_self), _size_1));
      }, []),
    );
  }, ["self"]),
], [
  ["orderList", "permutationOrderList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5leHQgPSBzZWxmOwoJCWxldCBhbnN3ZXIgPSBbbmV4dF07CgkJewoJCQluZXh0IDo9IG5leHQgKiBzZWxmOwoJCQlhbnN3ZXIuYWRkIShuZXh0KQoJCX0uZG9XaGlsZUZhbHNlIHsKCQkJbmV4dC5pc0lkZW50aXR5CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _next = _self;
    let _answer = [_next];
    _doWhileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        _next = _asterisk_2(_next, _self);
        return _addInPlace_2(_answer, _next);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIdentity_1(_next);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["patternPositions"],
  ["self", "pattern"],
  "eyA6c2VsZiA6cGF0dGVybiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpc3Q7CgkJbGV0IGsgPSBsaXN0LnNpemU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvKGspLnBvd2VyU2V0RG8geyA6ZWFjaCB8CgkJCWxldCBzdWJzZXF1ZW5jZSA9IGxpc3QuYXRBbGwoZWFjaCk7CgkJCShzdWJzZXF1ZW5jZS5yZWR1Y2VkUGVybXV0YXRpb24gPSBwYXR0ZXJuKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _pattern) {
    /* Statements */
    let _list = _list_1(_self);
    let _k = _size_1(_list);
    let _answer = [];
    _powerSetDo_2(
      _to_2(1n, _k),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _subsequence = _atAll_2(_list, _each);
        return _ifTrue_2(
          _equalsSign_2(_reducedPermutation_1(_subsequence), _pattern),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "pattern"]),
], [
  ["peaks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLmxpc3Q7CgkJMkwudG8ocC5zaXplIC0gMUwpLnNlbGVjdCB7IDppIHwKCQkJcFtpIC0gMUxdIDwgcFtpXSAmIHsKCQkJCXBbaV0gPiBwW2kgKyAxTF0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _list_1(_self);
    return _select_2(
      _to_2(2n, _hyphenMinus_2(_size_1(_p), 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_at_2(_p, _hyphenMinus_2(_i, 1n)), _at_2(_p, _i)),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(
              _at_2(_p, _i),
              _at_2(_p, _plusSign_2(_i, 1n)),
            );
          }, []),
        );
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["permutationCycles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cycles_1(_self);
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMgOj0gc2VsZi5jeWNsZXMuZGVlcENvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cyclesMutateInPlace_2(_self, _deepCopy_1(_cycles_1(_self)));
  }, ["self"]),
], [
  ["power", "circumflexAccent"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNOZWdhdGl2ZS5pZiB7CgkJCXNlbGYuaW52ZXJzZSBeIGFuSW50ZWdlci5uZWdhdGUKCQl9IHsKCQkJTGlzdChhbkludGVnZXIsIHNlbGYpLnByb2R1Y3QKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isNegative_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_inverse_1(_self), _negate_1(_anInteger));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_1(_List_2(_anInteger, _self));
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLnJpZ2h0SW52ZXJzaW9uQ291bnQ7CgkJbGV0IHIgPSBzZWxmLmRlZ3JlZS50b0J5KDFMLCAtMUwpOwoJCWMubWl4ZWRSYWRpeERlY29kZShyKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _rightInversionCount_1(_self);
    let _r = _toBy_3(_degree_1(_self), 1n, -1n);
    return _mixedRadixDecode_2(_c, _r);
  }, ["self"]),
], [
  ["reducedWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucmVkdWNlZFdvcmRzRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _reducedWordsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["reducedWordsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBmID0geyA6cCB8CgkJCWxldCBpc0lkZW50aXR5ID0gdHJ1ZTsKCQkJMUwudG9EbyhwLnNpemUgLSAxTCkgeyA6ZCB8CgkJCQlsZXQgZSA9IGQgKyAxTDsKCQkJCShwW2RdID4gcFtlXSkuaWZUcnVlIHsKCQkJCQlpc0lkZW50aXR5IDo9IGZhbHNlOwoJCQkJCXAuc3dhcFdpdGghKGQsIGUpOwoJCQkJCXAuUGVybXV0YXRpb24ucmVkdWNlZFdvcmRzRG8geyA6eCB8CgkJCQkJCXguYWRkIShkKTsKCQkJCQkJYUZ1bmN0aW9uKHgpCgkJCQkJfTsKCQkJCQlwLnN3YXBXaXRoIShkLCBlKQoJCQkJfQoJCQl9OwoJCQlpc0lkZW50aXR5LmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oW10pCgkJCX0KCQl9OwoJCWYoc2VsZi5saXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _f_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _isIdentity = true;
      _toDo_3(
        1n,
        _hyphenMinus_2(_size_1(_p), 1n),
        sl.annotateFunction(function (_d) {
          /* Statements */
          let _e = _plusSign_2(_d, 1n);
          return _ifTrue_2(
            _greaterThanSign_2(_at_2(_p, _d), _at_2(_p, _e)),
            sl.annotateFunction(function () {
              /* Statements */
              _isIdentity = false;
              _swapWithInPlace_3(_p, _d, _e);
              _reducedWordsDo_2(
                _Permutation_1(_p),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  _addInPlace_2(_x, _d);
                  return _aFunction_1(_x);
                }, ["x"]),
              );
              return _swapWithInPlace_3(_p, _d, _e);
            }, []),
          );
        }, ["d"]),
      );
      return _ifTrue_2(
        _isIdentity,
        sl.annotateFunction(function () {
          /* Statements */
          return _aFunction_1([]);
        }, []),
      );
    }, ["p"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_list_1(_self));
  }, ["self", "aFunction/1"]),
], [
  ["replace"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlhU2VxdWVuY2UuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi5pbWFnZShlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    return _collect_2(
      _aSequence,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _image_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aSequence"]),
], [
  ["rightActionProduct"],
  ["self", "aPermutation"],
  "eyA6c2VsZiA6YVBlcm11dGF0aW9uIHwKCQlzZWxmICogYVBlcm11dGF0aW9uCgl9",
  sl.annotateFunction(function (_self, _aPermutation) {
    /* Statements */
    return _asterisk_2(_self, _aPermutation);
  }, ["self", "aPermutation"]),
], [
  ["rightInversionCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpc3Q7CgkJbGV0IG4gPSBsaXN0LnNpemU7CgkJbGV0IGFuc3dlciA9IExpc3QobiwgbmlsKTsKCQkxTC50b0RvKG4pIHsgOmkgfAoJCQlsZXQgYyA9IDBMOwoJCQkoaSArIDFMKS50b0RvKG4pIHsgOmsgfAoJCQkJKGxpc3Rba10gPCBsaXN0W2ldKS5pZlRydWUgewoJCQkJCWMgOj0gYyArIDFMCgkJCQl9CgkJCX07CgkJCWFuc3dlcltpXSA6PSBjCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _list_1(_self);
    let _n = _size_1(_list);
    let _answer = _List_2(_n, null);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _c = 0n;
        _toDo_3(
          _plusSign_2(_i, 1n),
          _n,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _ifTrue_2(
              _lessThanSign_2(_at_2(_list, _k), _at_2(_list, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _plusSign_2(_c, 1n);
              }, []),
            );
          }, ["k"]),
        );
        return _putInPlace_3(_answer, _i, _c);
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["runs"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYubGlzdC5vcmRlcmVkU3Vic3RyaW5ncyhhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _orderedSubstrings_2(_list_1(_self), _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["runs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5zKGlzTGVzcy8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runs_2(_self, _isLess_2);
  }, ["self"]),
], [
  ["signature"],
  ["self"],
  "eyA6c2VsZiB8CgkJLTFMIF4gc2VsZi5pbnZlcnNpb25zLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(-1n, _size_1(_inversions_1(_self)));
  }, ["self"]),
], [
  ["stackSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXN0LnN0YWNrU29ydC5QZXJtdXRhdGlvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Permutation_1(_stackSort_1(_list_1(_self)));
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1Blcm11dGF0aW9uKCUpJy5mb3JtYXQoW3NlbGYuY3ljbGVzLnN0b3JlU3RyaW5nXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Permutation(%)", [_storeString_1(_cycles_1(_self))]);
  }, ["self"]),
], [
  ["support", "permutationSupport"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jeWNsZXMuY2F0ZW5hdGUuc29ydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sort_1(_catenate_1(_cycles_1(_self)));
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "aPermutation"],
  "eyA6c2VsZiA6YVBlcm11dGF0aW9uIHwKCQlsZXQgbGVuZ3RoID0gc2VsZi5kZWdyZWUubWF4KGFQZXJtdXRhdGlvbi5kZWdyZWUpOwoJCWFQZXJtdXRhdGlvbi5hcHBseVBlcm11dGF0aW9uKAoJCQlzZWxmLmFwcGx5UGVybXV0YXRpb24obGVuZ3RoLmlvdGEpCgkJKS5vcmRlcmluZy5QZXJtdXRhdGlvbgoJfQ==",
  sl.annotateFunction(function (_self, _aPermutation) {
    /* Statements */
    let _length = _max_2(_degree_1(_self), _degree_1(_aPermutation));
    return _Permutation_1(
      _ordering_1(
        _applyPermutation_2(
          _aPermutation,
          _applyPermutation_2(_self, _iota_1(_length)),
        ),
      ),
    );
  }, ["self", "aPermutation"]),
], [
  ["twoLineNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmRlZ3JlZS5pb3RhLAoJCQlzZWxmLmxpc3QKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_iota_1(_degree_1(_self)), _list_1(_self)];
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Permutations", [[
  ["Permutation", "listToPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uQ3ljbGVzLmlmIHsKCQkJc2VsZi5jeWNsZXNUb1Blcm11dGF0aW9uCgkJfSB7CgkJCXNlbGYuaXNQZXJtdXRhdGlvbkxpc3QuaWYgewoJCQkJc2VsZi5wZXJtdXRhdGlvbkxpc3RUb1Blcm11dGF0aW9uCgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+UGVybXV0YXRpb246IG5vdCBwZXJtdXRhdGlvbicpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationCycles_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _cyclesToPermutation_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPermutationList_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _permutationListToPermutation_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>Permutation: not permutation");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["cyclesToPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNhbm9uaWNhbEN5Y2xlcyA9IHNlbGYuaXNFbXB0eS5pZiB7CgkJCVtdCgkJfSB7CgkJCXNlbGYucGVybXV0YXRpb25DeWNsZXNUb0Nhbm9uaWNhbEZvcm0odHJ1ZSkKCQl9OwoJCXVuY2hlY2tlZEN5Y2xlc1RvUGVybXV0YXRpb24oCgkJCWNhbm9uaWNhbEN5Y2xlcywKCQkJc2VsZi5wZXJtdXRhdGlvbkRlZ3JlZQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _canonicalCycles = _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _permutationCyclesToCanonicalForm_2(_self, true);
      }, []),
    );
    return _uncheckedCyclesToPermutation_2(
      _canonicalCycles,
      _permutationDegree_1(_self),
    );
  }, ["self"]),
], [
  ["permutationListToPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ3ljbGVzVG9QZXJtdXRhdGlvbigKCQkJc2VsZi5wZXJtdXRhdGlvbkxpc3RUb1Blcm11dGF0aW9uQ3ljbGVzKHRydWUpLAoJCQlzZWxmLm1heAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedCyclesToPermutation_2(
      _permutationListToPermutationCycles_2(_self, true),
      _max_1(_self),
    );
  }, ["self"]),
], [
  ["uncheckedCyclesToPermutation"],
  ["self", "degree"],
  "eyA6c2VsZiA6ZGVncmVlIHwKCQl1bmNoZWNrZWRQZXJtdXRhdGlvbigKCQkJc2VsZi5jb2xsZWN0KEludGVnZXJWZWN0b3IvMSksCgkJCUludGVnZXIoZGVncmVlKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _degree) {
    /* Statements */
    return _uncheckedPermutation_2(
      _collect_2(_self, _IntegerVector_1),
      _Integer_1(_degree),
    );
  }, ["self", "degree"]),
]]);
_declareMethodList_3(["List"], "Permutations", [[
  ["cycles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uQ3ljbGVzLmlmIHsKCQkJc2VsZi5jeWNsZXNUb1Blcm11dGF0aW9uCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PmN5Y2xlczogbm90IHBlcm11dGF0aW9uIGN5Y2xlcycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationCycles_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _cyclesToPermutation_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>cycles: not permutation cycles");
      }, []),
    );
  }, ["self"]),
], [
  ["derangements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucGVybXV0YXRpb25zRG8geyA6ZWFjaCB8CgkJCXNlbGYud2l0aENvbGxlY3QoZWFjaCwgIT0pLmFsbFNhdGlzZnkoaWRlbnRpdHkvMSkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _permutationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _allSatisfy_2(
            _withCollect_3(_self, _each, _exclamationMarkEqualsSign_2),
            _identity_1,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["findPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZi5vcmRlcmluZykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Permutation_1(_ordering_1(_self));
  }, ["self"]),
], [
  ["findPermutation"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlsZXQgaW5kaWNlcyA9IGFTZXF1ZW5jZS5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLmluZGV4T2YoZWFjaCkKCQl9OwoJCWluZGljZXMuZmluZFBlcm11dGF0aW9uCgl9",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _indices = _collect_2(
      _aSequence,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _indexOf_2(_self, _each);
      }, ["each"]),
    );
    return _findPermutation_1(_indices);
  }, ["self", "aSequence"]),
], [
  ["heapsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taW5pbXVtQ2hhbmdlUGVybXV0YXRpb25zCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minimumChangePermutations_1(_self);
  }, ["self"]),
], [
  ["inversePermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuaW52ZXJzZVBlcm11dGF0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inversePermutation_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["inversionVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuaW52ZXJzaW9uVmVjdG9yCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inversionVector_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["isCyclicPermutation"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlQZXJtdXRhdGlvbihzZWxmKS5pc0N5Y2xpY1Blcm11dGF0aW9uKGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _isCyclicPermutation_2(_Permutation_1(_self), _anInteger);
  }, ["self", "anInteger"]),
], [
  ["isDerangement"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuaXNEZXJhbmdlbWVudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isDerangement_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["isGracefulPermutation"],
  ["p"],
  "eyA6cCB8CgkJcC5pc1Blcm11dGF0aW9uTGlzdCAmIHsKCQkJbGV0IGsgPSBwLnNpemU7CgkJCWxldCBxID0gcC5kaWZmZXJlbmNlcy5hYnMuc29ydDsKCQkJcSA9IFsxTCAuLiBrIC0gMUxdCgkJfQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _ampersand_2(
      _isPermutationList_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _size_1(_p);
        let _q = _sort_1(_abs_1(_differences_1(_p)));
        return _equalsSign_2(_q, _listRange_2(1n, _hyphenMinus_2(_k, 1n)));
      }, []),
    );
  }, ["p"]),
], [
  ["isInvolution"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuaXNJbnZvbHV0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isInvolution_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["isPermutationCycles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQkoc2VsZi5kZXB0aCA9IDNMKSAmIHsKCQkJCWxldCBlbnRyaWVzID0gc2VsZi5jYXRlbmF0ZTsKCQkJCWVudHJpZXMuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCQllYWNoLmlzSW50ZWdlclZhbHVlZE51bWJlciAmIHsKCQkJCQkJZWFjaC5pc1Bvc2l0aXZlCgkJCQkJfQoJCQkJfSAmIHsKCQkJCQllbnRyaWVzLmlzRHVwbGljYXRlRnJlZSg9KQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_depth_1(_self), 3n),
          sl.annotateFunction(function () {
            /* Statements */
            let _entries = _catenate_1(_self);
            return _ampersand_2(
              _allSatisfy_2(
                _entries,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _ampersand_2(
                    _isIntegerValuedNumber_1(_each),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _isPositive_1(_each);
                    }, []),
                  );
                }, ["each"]),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _isDuplicateFree_2(_entries, _equalsSign_2);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isPermutationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJdHJ1ZQoJCX0gewoJCQlsZXQgYXNjZW5kaW5nID0gc2VsZi5zb3J0OwoJCQlhc2NlbmRpbmcuaXNBcml0aG1ldGljUHJvZ3Jlc3Npb24gJiB7CgkJCQlhc2NlbmRpbmcuZmlyc3QgPSAxTCAmIHsKCQkJCQlhc2NlbmRpbmcubGFzdCA9IHNlbGYuc2l6ZQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _ascending = _sort_1(_self);
        return _ampersand_2(
          _isArithmeticProgression_1(_ascending),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_first_1(_ascending), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_last_1(_ascending), _size_1(_self));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isPermutationOf"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQkoc2VsZi5zaXplID0gYVNlcXVlbmNlLnNpemUpICYgewoJCQlzZWxmLmNvcHkuc29ydCA9IGFTZXF1ZW5jZS5jb3B5LnNvcnQKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_size_1(_self), _size_1(_aSequence)),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _sort_1(_copy_1(_self)),
          _sort_1(_copy_1(_aSequence)),
        );
      }, []),
    );
  }, ["self", "aSequence"]),
], [
  ["isSuperpermutation"],
  ["p"],
  "eyA6cCB8CgkJcC5hbHBoYWJldC5wZXJtdXRhdGlvbnMuYWxsU2F0aXNmeSB7IDpxIHwKCQkJcC5pbmNsdWRlc1N1YnN0cmluZyhxKQoJCX0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _allSatisfy_2(
      _permutations_1(_alphabet_1(_p)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _includesSubstring_2(_p, _q);
      }, ["q"]),
    );
  }, ["p"]),
], [
  ["leftInversionCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubGVmdEludmVyc2lvbkNvdW50Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _leftInversionCount_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["lexicographicPermutations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubGV4aWNvZ3JhcGhpY1Blcm11dGF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpOwoJCQl0cnVlCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _lexicographicPermutationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _addInPlace_2(_answer, _copy_1(_each));
        return true;
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["lexicographicPermutationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBsaXN0ID0gc2VsZi5jb3B5LnNvcnQ7CgkJbGV0IGNvbnRpbnVlID0gdHJ1ZTsKCQl7CgkJCWNvbnRpbnVlCgkJfS53aGlsZVRydWUgewoJCQljb250aW51ZSA6PSBhRnVuY3Rpb24obGlzdCk7CgkJCWNvbnRpbnVlLmlmVHJ1ZSB7CgkJCQlsZXQgbmV4dCA9IGxpc3QubmV4dFBlcm11dGF0aW9uTGV4aWNvZ3JhcGhpYyE7CgkJCQljb250aW51ZSA6PSBuZXh0LmlzTm90TmlsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _list = _sort_1(_copy_1(_self));
    let _continue = true;
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _continue;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _continue = _aFunction_1(_list);
        return _ifTrue_2(
          _continue,
          sl.annotateFunction(function () {
            /* Statements */
            let _next = _nextPermutationLexicographicInPlace_1(_list);
            return _continue = _isNotNil_1(_next);
          }, []),
        );
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["majorIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubWFqb3JJbmRleAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _majorIndex_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["minimumChangePermutations", "heapsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubWluaW11bUNoYW5nZVBlcm11dGF0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _minimumChangePermutationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["minimumChangePermutationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhID0gc2VsZi5jb3B5OwoJCWxldCBuID0gYS5zaXplOwoJCWxldCBjID0gTGlzdChuLCAxTCk7CgkJbGV0IGkgPSAyTDsKCQlsZXQgc3dhcCA9IHsgOmkgOmogfAoJCQlsZXQgdCA9IGFbaV07CgkJCWFbaV0gOj0gYVtqXTsKCQkJYVtqXSA6PSB0CgkJfTsKCQlhRnVuY3Rpb24oYSk7CgkJewoJCQlpIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCShjW2ldIDwgaSkuaWYgewoJCQkJaS5pc09kZC5pZiB7CgkJCQkJc3dhcCgxTCwgaSkKCQkJCX0gewoJCQkJCXN3YXAoY1tpXSwgaSkKCQkJCX07CgkJCQlhRnVuY3Rpb24oYSk7CgkJCQljW2ldIDo9IGNbaV0gKyAxTDsKCQkJCWkgOj0gMkwKCQkJfSB7CgkJCQljW2ldIDo9IDFMOwoJCQkJaSA6PSBpICsgMUwKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _a = _copy_1(_self);
    let _n = _size_1(_a);
    let _c = _List_2(_n, 1n);
    let _i = 2n;
    let _swap_2 = sl.annotateFunction(function (_i, _j) {
      /* Statements */
      let _t = _at_2(_a, _i);
      _putInPlace_3(_a, _i, _at_2(_a, _j));
      return _putInPlace_3(_a, _j, _t);
    }, ["i", "j"]);
    sl.splArityCheck(_swap_2, 2, "Initializer: _swap_2");
    _aFunction_1(_a);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_at_2(_c, _i), _i),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _isOdd_1(_i),
              sl.annotateFunction(function () {
                /* Statements */
                return _swap_2(1n, _i);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _swap_2(_at_2(_c, _i), _i);
              }, []),
            );
            _aFunction_1(_a);
            _putInPlace_3(_c, _i, _plusSign_2(_at_2(_c, _i), 1n));
            return _i = 2n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _i, 1n);
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["nextPermutationLexicographicInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN3YXAgPSB7IDppIDpqIHwKCQkJbGV0IHQgPSBzZWxmW2ldOwoJCQlzZWxmW2ldIDo9IHNlbGZbal07CgkJCXNlbGZbal0gOj0gdAoJCX07CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGsgPSBuOwoJCXsKCQkJayA+IDFMICYgewoJCQkJc2VsZltrIC0gMUxdID49IHNlbGZba10KCQkJfQoJCX0ud2hpbGVUcnVlIHsKCQkJayA6PSBrIC0gMUwKCQl9OwoJCWsgOj0gayAtIDFMOwoJCShrID0gMEwpLmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxldCBsID0gbjsKCQkJewoJCQkJc2VsZltsXSA8PSBzZWxmW2tdCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWwgOj0gbCAtIDFMCgkJCX07CgkJCXN3YXAoaywgbCk7CgkJCWsgOj0gayArIDFMOwoJCQlsIDo9IG47CgkJCXsKCQkJCWwgPiBrCgkJCX0ud2hpbGVUcnVlIHsKCQkJCXN3YXAoaywgbCk7CgkJCQlsIDo9IGwgLSAxTDsKCQkJCWsgOj0gayArIDFMCgkJCX07CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _swap_2 = sl.annotateFunction(function (_i, _j) {
      /* Statements */
      let _t = _at_2(_self, _i);
      _putInPlace_3(_self, _i, _at_2(_self, _j));
      return _putInPlace_3(_self, _j, _t);
    }, ["i", "j"]);
    sl.splArityCheck(_swap_2, 2, "Initializer: _swap_2");
    let _n = _size_1(_self);
    let _k = _n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _at_2(_self, _hyphenMinus_2(_k, 1n)),
              _at_2(_self, _k),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _hyphenMinus_2(_k, 1n);
      }, []),
    );
    _k = _hyphenMinus_2(_k, 1n);
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _at_2(_self, _l),
              _at_2(_self, _k),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _l = _hyphenMinus_2(_l, 1n);
          }, []),
        );
        _swap_2(_k, _l);
        _k = _plusSign_2(_k, 1n);
        _l = _n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_l, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _swap_2(_k, _l);
            _l = _hyphenMinus_2(_l, 1n);
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["nthLexicographicPermutation"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGluZGV4ID0gMUw7CgkJbGV0IGFuc3dlciA9IG5pbDsKCQlzZWxmLmxleGljb2dyYXBoaWNQZXJtdXRhdGlvbnNEbyB7IDplYWNoIHwKCQkJKGluZGV4ID0gbikuaWYgewoJCQkJYW5zd2VyIDo9IGVhY2guY29weTsKCQkJCWZhbHNlCgkJCX0gewoJCQkJaW5kZXggOj0gaW5kZXggKyAxTDsKCQkJCXRydWUKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _index = 1n;
    let _answer = null;
    _lexicographicPermutationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_index, _n),
          sl.annotateFunction(function () {
            /* Statements */
            _answer = _copy_1(_each);
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return true;
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "n"]),
], [
  ["partialInversePermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLm1pbjsKCQkobSA9IDFMKS5pZiB7CgkJCWxldCB1ID0gMUwudG8oSW5maW5pdHkpOwoJCQlsZXQgeCA9IHNlbGYubWluaW11bUV4Y2x1ZGVkVmFsdWUodSkgLSAxTDsKCQkJMUwudG9Db2xsZWN0KHgpIHsgOmkgfAoJCQkJc2VsZi5pbmRleE9mSWZBYnNlbnQoaSkgeyBuaWwgfQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3BhcnRpYWxJbnZlcnNlUGVybXV0YXRpb24nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _min_1(_self);
    return _if_3(
      _equalsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _to_2(1n, Infinity);
        let _x = _hyphenMinus_2(_minimumExcludedValue_2(_self, _u), 1n);
        return _toCollect_3(
          1n,
          _x,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _indexOfIfAbsent_3(
              _self,
              _i,
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
            );
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "partialInversePermutation");
      }, []),
    );
  }, ["self"]),
], [
  ["permutationCycles"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuY3ljbGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cycles_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationCycles"],
  ["self", "deleteUnaryCycles"],
  "eyA6c2VsZiA6ZGVsZXRlVW5hcnlDeWNsZXMgfAoJCXNlbGYucGVybXV0YXRpb25MaXN0VG9QZXJtdXRhdGlvbkN5Y2xlcyhkZWxldGVVbmFyeUN5Y2xlcykKCX0=",
  sl.annotateFunction(function (_self, _deleteUnaryCycles) {
    /* Statements */
    return _permutationListToPermutationCycles_2(_self, _deleteUnaryCycles);
  }, ["self", "deleteUnaryCycles"]),
], [
  ["permutationCyclesToCanonicalForm"],
  ["self", "deleteUnaryCycles"],
  "eyA6c2VsZiA6ZGVsZXRlVW5hcnlDeWNsZXMgfAoJCXNlbGYKCQkucGVybXV0YXRpb25DeWNsZXNUb1Blcm11dGF0aW9uTGlzdAoJCS5wZXJtdXRhdGlvbkxpc3RUb1Blcm11dGF0aW9uQ3ljbGVzKGRlbGV0ZVVuYXJ5Q3ljbGVzKQoJfQ==",
  sl.annotateFunction(function (_self, _deleteUnaryCycles) {
    /* Statements */
    return _permutationListToPermutationCycles_2(
      _permutationCyclesToPermutationList_1(_self),
      _deleteUnaryCycles,
    );
  }, ["self", "deleteUnaryCycles"]),
], [
  ["permutationCyclesToPermutationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJtdXRhdGlvbkN5Y2xlc1RvUGVybXV0YXRpb25MaXN0KAoJCQlzZWxmLnBlcm11dGF0aW9uRGVncmVlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _permutationCyclesToPermutationList_2(
      _self,
      _permutationDegree_1(_self),
    );
  }, ["self"]),
], [
  ["permutationCyclesToPermutationList"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyID0gMCkuaWYgewoJCQlbXQoJCX0gewoJCQlsZXQgYW5zd2VyID0gYW5JbnRlZ2VyLmlvdGE7CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQkxLnRvRG8oZWFjaC5zaXplKSB7IDppbmRleCB8CgkJCQkJYW5zd2VyW2VhY2hbaW5kZXhdXSA6PSBlYWNoLmF0V3JhcChpbmRleCArIDEpCgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_anInteger, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _iota_1(_anInteger);
        _do_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _toDo_3(
              1n,
              _size_1(_each),
              sl.annotateFunction(function (_index) {
                /* Statements */
                return _putInPlace_3(
                  _answer,
                  _at_2(_each, _index),
                  _atWrap_2(_each, _plusSign_2(_index, 1n)),
                );
              }, ["index"]),
            );
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["permutationDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uQ3ljbGVzLmlmIHsKCQkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJCTBMCgkJCX0gewoJCQkJc2VsZi5jYXRlbmF0ZS5tYXgKCQkJfQoJCX0gewoJCQlzZWxmLmlzUGVybXV0YXRpb25MaXN0LmlmIHsKCQkJCXNlbGYubWF4CgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+cGVybXV0YXRpb25EZWdyZWU6IG5vdCBhIHBlcm11dGF0aW9uJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationCycles_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEmpty_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _max_1(_catenate_1(_self));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPermutationList_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _max_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "List>>permutationDegree: not a permutation",
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["permutationFixedPoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuZml4ZWRQb2ludHMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fixedPoints_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuZ3JhcGgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graph_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationHasPattern"],
  ["self", "pattern"],
  "eyA6c2VsZiA6cGF0dGVybiB8CgkJUGVybXV0YXRpb24oc2VsZikuaGFzUGF0dGVybihwYXR0ZXJuKQoJfQ==",
  sl.annotateFunction(function (_self, _pattern) {
    /* Statements */
    return _hasPattern_2(_Permutation_1(_self), _pattern);
  }, ["self", "pattern"]),
], [
  ["permutationInversions"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuaW52ZXJzaW9ucwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inversions_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubGVuZ3RoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _length_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uTGlzdC5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5wZXJtdXRhdGlvbkN5Y2xlc1RvUGVybXV0YXRpb25MaXN0KHNlbGYucGVybXV0YXRpb25EZWdyZWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _permutationCyclesToPermutationList_2(
          _self,
          _permutationDegree_1(_self),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["permutationList"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlQZXJtdXRhdGlvbihzZWxmKS5saXN0KGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _list_2(_Permutation_1(_self), _anInteger);
  }, ["self", "anInteger"]),
], [
  ["permutationListToPermutationCycle"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW2FuSW50ZWdlcl07CgkJbGV0IG5leHRJdGVtID0gc2VsZlthbkludGVnZXJdOwoJCXsKCQkJbmV4dEl0ZW0gPSBhbkludGVnZXIKCQl9LndoaWxlRmFsc2UgewoJCQlhbnN3ZXIuYWRkIShuZXh0SXRlbSk7CgkJCW5leHRJdGVtIDo9IHNlbGZbbmV4dEl0ZW1dCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = [_anInteger];
    let _nextItem = _at_2(_self, _anInteger);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_nextItem, _anInteger);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _nextItem);
        return _nextItem = _at_2(_self, _nextItem);
      }, []),
    );
    return _answer;
  }, ["self", "anInteger"]),
], [
  ["permutationListToPermutationCycles"],
  ["self", "deleteUnaryCycles"],
  "eyA6c2VsZiA6ZGVsZXRlVW5hcnlDeWNsZXMgfAoJCWxldCB2aXNpdGVkID0gU2V0KFtdLCA9KTsKCQlsZXQgYW5zd2VyID0gW107CgkJMUwudG9EbyhzZWxmLnNpemUpIHsgOmVhY2ggfAoJCQl2aXNpdGVkLmluY2x1ZGVzKGVhY2gpLmlmRmFsc2UgewoJCQkJbGV0IGN5Y2xlID0gc2VsZi5wZXJtdXRhdGlvbkxpc3RUb1Blcm11dGF0aW9uQ3ljbGUoZWFjaCk7CgkJCQl2aXNpdGVkLmFkZEFsbCEoY3ljbGUpOwoJCQkJYW5zd2VyLmFkZCEoY3ljbGUpCgkJCX0KCQl9OwoJCWRlbGV0ZVVuYXJ5Q3ljbGVzLmlmIHsKCQkJYW5zd2VyLnJlamVjdCB7IDplYWNoIHwKCQkJCWVhY2guc2l6ZSA9IDFMCgkJCX0KCQl9IHsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _deleteUnaryCycles) {
    /* Statements */
    let _visited = _Set_2([], _equalsSign_2);
    let _answer = [];
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifFalse_2(
          _includes_2(_visited, _each),
          sl.annotateFunction(function () {
            /* Statements */
            let _cycle = _permutationListToPermutationCycle_2(_self, _each);
            _addAllInPlace_2(_visited, _cycle);
            return _addInPlace_2(_answer, _cycle);
          }, []),
        );
      }, ["each"]),
    );
    return _if_3(
      _deleteUnaryCycles,
      sl.annotateFunction(function () {
        /* Statements */
        return _reject_2(
          _answer,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_size_1(_each), 1n);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self", "deleteUnaryCycles"]),
], [
  ["permutationMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubWF0cml4KAoJCQlzZWxmLnBlcm11dGF0aW9uRGVncmVlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrix_2(_Permutation_1(_self), _permutationDegree_1(_self));
  }, ["self"]),
], [
  ["permutationMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubWF4Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationMin"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikubWluCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationOrder"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikub3JkZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _order_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationOrderList"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikub3JkZXJMaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _orderList_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationPatternPositions"],
  ["self", "pattern"],
  "eyA6c2VsZiA6cGF0dGVybiB8CgkJUGVybXV0YXRpb24oc2VsZikucGF0dGVyblBvc2l0aW9ucyhwYXR0ZXJuKQoJfQ==",
  sl.annotateFunction(function (_self, _pattern) {
    /* Statements */
    return _patternPositions_2(_Permutation_1(_self), _pattern);
  }, ["self", "pattern"]),
], [
  ["permutationPeaks"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikucGVha3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _peaks_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationPower"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyID0gMEwpLmlmIHsKCQkJUGVybXV0YXRpb24oc2VsZi5wZXJtdXRhdGlvbkRlZ3JlZS5pb3RhKQoJCX0gewoJCQlQZXJtdXRhdGlvbihzZWxmKSBeIGFuSW50ZWdlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_anInteger, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Permutation_1(_iota_1(_permutationDegree_1(_self)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_Permutation_1(_self), _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["permutationProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVudHJpZXMgPSBzZWxmLmNvbGxlY3QoUGVybXV0YXRpb24vMSk7CgkJZW50cmllcy5pc0VtcHR5LmlmIHsKCQkJW10uY3ljbGVzCgkJfSB7CgkJCShlbnRyaWVzLnNpemUgPSAxTCkuaWYgewoJCQkJZW50cmllcy5maXJzdAoJCQl9IHsKCQkJCWVudHJpZXMucmVkdWNlKHRpbWVzLzIpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _entries = _collect_2(_self, _Permutation_1);
    return _if_3(
      _isEmpty_1(_entries),
      sl.annotateFunction(function () {
        /* Statements */
        return _cycles_1([]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_size_1(_entries), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _first_1(_entries);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _reduce_2(_entries, _times_2);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["permutationRank"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikucmFuawoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rank_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationReplace"],
  ["self", "aPermutation"],
  "eyA6c2VsZiA6YVBlcm11dGF0aW9uIHwKCQlQZXJtdXRhdGlvbihhUGVybXV0YXRpb24pLnJlcGxhY2Uoc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _aPermutation) {
    /* Statements */
    return _replace_2(_Permutation_1(_aPermutation), _self);
  }, ["self", "aPermutation"]),
], [
  ["permutationRuns"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikucnVucwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runs_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationSupport"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikuc3VwcG9ydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _support_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["permutationSymbol"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uTGlzdC5pZiB7CgkJCS0xTCBeIHNlbGYucGVybXV0YXRpb25JbnZlcnNpb25zLnNpemUKCQl9IHsKCQkJMEwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(
          -1n,
          _size_1(_permutationInversions_1(_self)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["permutations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucGVybXV0YXRpb25zRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _permutationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["permutations"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJc2VsZi5zdWJzZXRzIHsgOmVhY2ggfAoJCQllYWNoLnNpemUgPSBzaXplCgkJfS5jb2xsZWN0Q2F0ZW5hdGUocGVybXV0YXRpb25zLzEpCgl9",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _collectCatenate_2(
      _subsets_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_size_1(_each), _size);
        }, ["each"]),
      ),
      _permutations_1,
    );
  }, ["self", "size"]),
], [
  ["permutationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29weS5wZXJtdXRhdGlvbnNTdGFydGluZ0F0RG8oMUwsIGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _permutationsStartingAtDo_3(_copy_1(_self), 1n, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["permutationsStartingAtDo"],
  ["self", "anInteger", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMSB8CgkJKGFuSW50ZWdlciA+IHNlbGYuc2l6ZSkuaWZGYWxzZSB7CgkJCShhbkludGVnZXIgPSBzZWxmLnNpemUpLmlmIHsKCQkJCWFGdW5jdGlvbihzZWxmKQoJCQl9IHsKCQkJCWFuSW50ZWdlci50b0RvKHNlbGYuc2l6ZSkgeyA6aW5kZXggfAoJCQkJCXNlbGYuc3dhcFdpdGghKGFuSW50ZWdlciwgaW5kZXgpOwoJCQkJCXNlbGYucGVybXV0YXRpb25zU3RhcnRpbmdBdERvKGFuSW50ZWdlciArIDFMLCBhRnVuY3Rpb24vMSk7CgkJCQkJc2VsZi5zd2FwV2l0aCEoYW5JbnRlZ2VyLCBpbmRleCkKCQkJCX0KCQkJfQoJCX07CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aFunction_1",
    ); /* Statements */
    _ifFalse_2(
      _greaterThanSign_2(_anInteger, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_anInteger, _size_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _toDo_3(
              _anInteger,
              _size_1(_self),
              sl.annotateFunction(function (_index) {
                /* Statements */
                _swapWithInPlace_3(_self, _anInteger, _index);
                _permutationsStartingAtDo_3(
                  _self,
                  _plusSign_2(_anInteger, 1n),
                  _aFunction_1,
                );
                return _swapWithInPlace_3(_self, _anInteger, _index);
              }, ["index"]),
            );
          }, []),
        );
      }, []),
    );
    return null;
  }, ["self", "anInteger", "aFunction/1"]),
], [
  ["permute"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LlBlcm11dGF0aW9uLmFwcGx5UGVybXV0YXRpb24oc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyPermutation_2(_Permutation_1(_anObject), _self);
  }, ["self", "anObject"]),
], [
  ["plainChanges", "steinhausJohnsonTrotter"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucGxhaW5DaGFuZ2VzRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _plainChangesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["plainChangesDo", "steinhausJohnsonTrotterDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBwID0gc2VsZi5jb3B5OwoJCWxldCBxID0gc2VsZi5jb3B5OwoJCWxldCBuID0gcC5zaXplOwoJCWxldCBkID0gTGlzdChuLCAtMUwpOwoJCWxldCBtb3ZlID0geyA6eCA6eSB8CgkJCWxldCB6ID0gcFtxW3hdICsgeV07CgkJCXBbcVt4XV0gOj0gejsKCQkJcFtxW3hdICsgeV0gOj0geDsKCQkJcVt6XSA6PSBxW3hdOwoJCQlxW3hdIDo9IHFbeF0gKyB5CgkJfTsKCQlsZXQgcGVybSA9IHsgOmkgfAoJCQkoaSA+IG4pLmlmIHsKCQkJCWFGdW5jdGlvbihwKQoJCQl9IHsKCQkJCXBlcm0oaSArIDFMKTsKCQkJCShpIC0gMUwpLnRpbWVzUmVwZWF0IHsKCQkJCQltb3ZlKGksIGRbaV0pOwoJCQkJCXBlcm0oaSArIDFMKQoJCQkJfTsKCQkJCWRbaV0gOj0gMEwgLSBkW2ldCgkJCX0KCQl9OwoJCXBlcm0oMUwpOwoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _p = _copy_1(_self);
    let _q = _copy_1(_self);
    let _n = _size_1(_p);
    let _d = _List_2(_n, -1n);
    let _move_2 = sl.annotateFunction(function (_x, _y) {
      /* Statements */
      let _z = _at_2(_p, _plusSign_2(_at_2(_q, _x), _y));
      _putInPlace_3(_p, _at_2(_q, _x), _z);
      _putInPlace_3(_p, _plusSign_2(_at_2(_q, _x), _y), _x);
      _putInPlace_3(_q, _z, _at_2(_q, _x));
      return _putInPlace_3(_q, _x, _plusSign_2(_at_2(_q, _x), _y));
    }, ["x", "y"]);
    sl.splArityCheck(_move_2, 2, "Initializer: _move_2");
    let _perm_1 = sl.annotateFunction(function (_i) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_i, _n),
        sl.annotateFunction(function () {
          /* Statements */
          return _aFunction_1(_p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _perm_1(_plusSign_2(_i, 1n));
          _timesRepeat_2(
            _hyphenMinus_2(_i, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              _move_2(_i, _at_2(_d, _i));
              return _perm_1(_plusSign_2(_i, 1n));
            }, []),
          );
          return _putInPlace_3(_d, _i, _hyphenMinus_2(0n, _at_2(_d, _i)));
        }, []),
      );
    }, ["i"]);
    sl.splArityCheck(_perm_1, 1, "Initializer: _perm_1");
    _perm_1(1n);
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["reducedPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlcXVlbmNlID0gc2VsZi5zb3J0OwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VxdWVuY2UuaW5kZXhPZihlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _sequence = _sort_1(_self);
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _indexOf_2(_sequence, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["rightInversionCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVybXV0YXRpb24oc2VsZikucmlnaHRJbnZlcnNpb25Db3VudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rightInversionCount_1(_Permutation_1(_self));
  }, ["self"]),
], [
  ["rightInversionCountToPermutation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5yaWdodEludmVyc2lvbkNvdW50VG9QZXJtdXRhdGlvbkxpc3QKCQkuUGVybXV0YXRpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Permutation_1(_rightInversionCountToPermutationList_1(_self));
  }, ["self"]),
], [
  ["rightInversionCountToPermutationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLnNpemUuaW90YTsKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxpc3QucmVtb3ZlQXQhKGVhY2ggKyAxTCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _iota_1(_size_1(_self));
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _removeAtInPlace_2(_list, _plusSign_2(_each, 1n));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["signature"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Blcm11dGF0aW9uTGlzdC5pZiB7CgkJCVBlcm11dGF0aW9uKHNlbGYpLnNpZ25hdHVyZQoJCX0gewoJCQkwTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPermutationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _signature_1(_Permutation_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["stackSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YWNrID0gU3RhY2soKTsKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5kbyB7IDp4IHwKCQkJewoJCQkJbGV0IG4gPSBzdGFjay5wZWVrOwoJCQkJbiAhPSBuaWwgJiB7CgkJCQkJeCA+IG4KCQkJCX0KCQkJfS53aGlsZVRydWUgewoJCQkJYW5zd2VyLmFkZCEoc3RhY2sucG9wISkKCQkJfTsKCQkJc3RhY2sucHVzaCEoeCkKCQl9OwoJCXsKCQkJc3RhY2suaXNFbXB0eQoJCX0ud2hpbGVGYWxzZSB7CgkJCWFuc3dlci5hZGQhKHN0YWNrLnBvcCEpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _stack = _Stack_0();
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _n = _peek_1(_stack);
            return _ampersand_2(
              _exclamationMarkEqualsSign_2(_n, null),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_x, _n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _popInPlace_1(_stack));
          }, []),
        );
        return _pushInPlace_2(_stack, _x);
      }, ["x"]),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_stack);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _popInPlace_1(_stack));
      }, []),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@ArithmeticProgression"], "Permutations", [[
  ["permutationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUxpc3Qoc2VsZikucGVybXV0YXRpb25zRG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _permutationsDo_2(_List_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Permutations", [[
  ["bitReversalPermutation"],
  ["k"],
  "eyA6ayB8CgkJbGV0IG4gPSAyTCBeIGsgLSAxTDsKCQkwTC50b0NvbGxlY3QobikgeyA6aSB8CgkJCWkuYml0UmV2ZXJzZShrKQoJCX0gKyAxTAoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _n = _hyphenMinus_2(_circumflexAccent_2(2n, _k), 1n);
    return _plusSign_2(
      _toCollect_3(
        0n,
        _n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _bitReverse_2(_i, _k);
        }, ["i"]),
      ),
      1n,
    );
  }, ["k"]),
], [
  ["heapsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pb3RhLmhlYXBzQWxnb3JpdGhtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _heapsAlgorithm_1(_iota_1(_self));
  }, ["self"]),
], [
  ["insertionPermutations"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQlsZXQgcmVvcmRlci8xID0gbWV0aG9kLmNhc2VPZigKCQkJWwoJCQkJJ0Zyb250VG9CYWNrJyAtPiB7IGlkZW50aXR5LzEgfSwKCQkJCSdCYWNrVG9Gcm9udCcgLT4geyByZXZlcnNlLzEgfQoJCQldCgkJKTsKCQlsZXQgZi8xID0geyA6biB8CgkJCShuID0gMUwpLmlmIHsKCQkJCVtbMUxdXQoJCQl9IHsKCQkJCWYobiAtIDFMKS5jb2xsZWN0IHsgOnggfAoJCQkJCVsxTCAuLiBuXS5yZW9yZGVyLmNvbGxlY3QgeyA6aSB8CgkJCQkJCWxldCB5ID0geC5jb3B5OwoJCQkJCQl5Lmluc2VydEF0IShuLCBpKTsKCQkJCQkJeQoJCQkJCX0KCQkJCX0uY2F0ZW5hdGUKCQkJfQoJCX0ubWVtb2l6ZSh0cnVlKTsKCQkxTC50b0NvbGxlY3Qoc2VsZiwgZi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    let _reorder_1 = _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "FrontToBack",
        sl.annotateFunction(function () {
          /* Statements */
          return _identity_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "BackToFront",
        sl.annotateFunction(function () {
          /* Statements */
          return _reverse_1;
        }, []),
      ),
    ]);
    sl.splArityCheck(_reorder_1, 1, "Initializer: _reorder_1");
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return [[1n]];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _catenate_1(
              _collect_2(
                _f_1(_hyphenMinus_2(_n, 1n)),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return _collect_2(
                    _reorder_1(_listRange_2(1n, _n)),
                    sl.annotateFunction(function (_i) {
                      /* Statements */
                      let _y = _copy_1(_x);
                      _insertAtInPlace_3(_y, _n, _i);
                      return _y;
                    }, ["i"]),
                  );
                }, ["x"]),
              ),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _toCollect_3(1n, _self, _f_1);
  }, ["self", "method"]),
], [
  ["minimumChangePermutations", "heapsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pb3RhLm1pbmltdW1DaGFuZ2VQZXJtdXRhdGlvbnMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minimumChangePermutations_1(_iota_1(_self));
  }, ["self"]),
], [
  ["permutationUnrank"],
  ["rank", "degree"],
  "eyA6cmFuayA6ZGVncmVlIHwKCQlyYW5rLm1peGVkUmFkaXhFbmNvZGUoCgkJCWRlZ3JlZS50b0J5KDFMLCAtMUwpCgkJKS5yaWdodEludmVyc2lvbkNvdW50VG9QZXJtdXRhdGlvbgoJfQ==",
  sl.annotateFunction(function (_rank, _degree) {
    /* Statements */
    return _rightInversionCountToPermutation_1(
      _mixedRadixEncode_2(_rank, _toBy_3(_degree, 1n, -1n)),
    );
  }, ["rank", "degree"]),
], [
  ["plainChanges", "steinhausJohnsonTrotter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAxTCkuaWYgewoJCQlzZWxmLmVycm9yKCdwbGFpbkNoYW5nZXM6IG4gPCAxJykKCQl9IHsKCQkJc2VsZi5pb3RhLnBsYWluQ2hhbmdlcwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "plainChanges: n < 1");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plainChanges_1(_iota_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["reversalPermutation"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJWzBMIC4uIGIgXiBuIC0gMUxdLmNvbGxlY3QgeyA6aSB8CgkJCWkuaW50ZWdlclJldmVyc2UoYiwgbikgKyAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _collect_2(
      _listRange_2(0n, _hyphenMinus_2(_circumflexAccent_2(_b, _n), 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _plusSign_2(_integerReverse_3(_i, _b, _n), 1n);
      }, ["i"]),
    );
  }, ["n", "b"]),
]]);
_declareMethodList_3(["List"], "Permutations", [[
  ["multisetPermutations"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZiB7CgkJCVtzZWxmXQoJCX0gewoJCQlsZXQgYW5zd2VyID0gW107CgkJCXNlbGYubXVsdGlzZXRQZXJtdXRhdGlvbnNEb0xpbmsgeyA6ZWFjaCB8CgkJCQlhbnN3ZXIuYWRkIShlYWNoLkxpc3QpCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_self];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _multisetPermutationsDoLink_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _List_1(_each));
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["multisetPermutationsDo"],
  ["self", "visit/1"],
  "eyA6c2VsZiA6dmlzaXQvMSB8CgkJc2VsZi5tdWx0aXNldFBlcm11dGF0aW9uc0RvTGluayB7IDplYWNoIHwKCQkJdmlzaXQoZWFjaC5MaXN0KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _self, _visit_1",
    ); /* Statements */
    return _multisetPermutationsDoLink_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _visit_1(_List_1(_each));
      }, ["each"]),
    );
  }, ["self", "visit/1"]),
], [
  ["multisetPermutationsDoLink"],
  ["self", "visit/1"],
  "eyA6c2VsZiA6dmlzaXQvMSB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGwgPSBMaW5rZWRMaXN0KHNlbGYuc29ydChzdWNjZWVkcy8yKSk7CgkJbGV0IGggPSBsLmZpcnN0TGluazsKCQlsZXQgaSA9IGwubGlua0F0KG4gLSAxTCk7CgkJbGV0IGogPSBsLmxhc3RMaW5rOwoJCXZpc2l0KGgpOwoJCXsKCQkJai5uZXh0TGluay5pc05vdE5pbCB8IHsKCQkJCWoudmFsdWUgPCBoLnZhbHVlCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBzID0gKAoJCQkJai5uZXh0TGluay5pc05vdE5pbCAmIHsKCQkJCQlpLnZhbHVlID49IGoubmV4dExpbmsudmFsdWUKCQkJCX0KCQkJKS5pZiB7CgkJCQlqCgkJCX0gewoJCQkJaQoJCQl9OwoJCQlsZXQgdCA9IHMubmV4dExpbms7CgkJCXMubmV4dExpbmsgOj0gdC5uZXh0TGluazsKCQkJdC5uZXh0TGluayA6PSBoOwoJCQkodC52YWx1ZSA8IGgudmFsdWUpLmlmVHJ1ZSB7CgkJCQlpIDo9IHQKCQkJfTsKCQkJaiA6PSBpLm5leHRMaW5rOwoJCQloIDo9IHQ7CgkJCXZpc2l0KGgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _self, _visit_1",
    ); /* Statements */
    let _n = _size_1(_self);
    let _l = _LinkedList_1(_sort_2(_self, _succeeds_2));
    let _h = _firstLink_1(_l);
    let _i = _linkAt_2(_l, _hyphenMinus_2(_n, 1n));
    let _j = _lastLink_1(_l);
    _visit_1(_h);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isNotNil_1(_nextLink_1(_j)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_value_1(_j), _value_1(_h));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _if_3(
          _ampersand_2(
            _isNotNil_1(_nextLink_1(_j)),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSignEqualsSign_2(
                _value_1(_i),
                _value_1(_nextLink_1(_j)),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _j;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i;
          }, []),
        );
        let _t = _nextLink_1(_s);
        _nextLinkMutateInPlace_2(_s, _nextLink_1(_t));
        _nextLinkMutateInPlace_2(_t, _h);
        _ifTrue_2(
          _lessThanSign_2(_value_1(_t), _value_1(_h)),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _t;
          }, []),
        );
        _j = _nextLink_1(_i);
        _h = _t;
        return _visit_1(_h);
      }, []),
    );
  }, ["self", "visit/1"]),
]]);
_declareMethodList_3(["Float"], "Permutations", [[
  ["mahonianNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKAoJCQluID0gMEwgJiB7CgkJCQlrID0gMEwKCQkJfQoJCSkuaWYgewoJCQkxTAoJCX0gewoJCQkobiA9IC0xTCkuaWYgewoJCQkJMEwKCQkJfSB7CgkJCQlsZXQgbSA9IG4gKiAobiAtIDFMKSAvIDJMOwoJCQkJKAoJCQkJCWsgPj0gMEwgJiB7CgkJCQkJCWsgPD0gbQoJCQkJCX0KCQkJCSkuaWYgewoJCQkJCWxldCBhID0gbWFob25pYW5OdW1iZXIobiwgayAtIDFMKTsKCQkJCQlsZXQgYiA9IG1haG9uaWFuTnVtYmVyKG4gLSAxTCwgayk7CgkJCQkJbGV0IGMgPSBtYWhvbmlhbk51bWJlcihuIC0gMUwsIGsgLSBuKTsKCQkJCQlhICsgYiAtIGMKCQkJCX0gewoJCQkJCTBMCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_k, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, -1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _solidus_2(_asterisk_2(_n, _hyphenMinus_2(_n, 1n)), 2n);
            return _if_3(
              _ampersand_2(
                _greaterThanSignEqualsSign_2(_k, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(_k, _m);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                let _a = _mahonianNumber_2(_n, _hyphenMinus_2(_k, 1n));
                let _b = _mahonianNumber_2(_hyphenMinus_2(_n, 1n), _k);
                let _c = _mahonianNumber_2(
                  _hyphenMinus_2(_n, 1n),
                  _hyphenMinus_2(_k, _n),
                );
                return _hyphenMinus_2(_plusSign_2(_a, _b), _c);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
]]);
