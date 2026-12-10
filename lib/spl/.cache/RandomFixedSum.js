_declareMethodList_3(["@RandomNumberGenerator"], "RandomFixedSum", [[
  ["katoYamasakiAlgorithm"],
  ["self", "u", "m"],
  "eyA6c2VsZiA6dSA6bSB8CgkJbGV0IFt1bWluLCB1bWF4LCB0YXJnZXRVdGlsXSA9IHU7CgkJbGV0IHNldHMgPSBbXTsKCQltLnRpbWVzUmVwZWF0IHsKCQkJbGV0IHRhc2tTZXQgPSBbXTsKCQkJbGV0IHRvdGFsVXRpbCA9IDA7CgkJCXsKCQkJCXRvdGFsVXRpbCA8IHRhcmdldFV0aWwKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IHogPSBzZWxmLm5leHRSYW5kb21GbG9hdCh1bWluLCB1bWF4KTsKCQkJCSgoeiArIHRvdGFsVXRpbCkgPiB0YXJnZXRVdGlsKS5pZlRydWUgewoJCQkJCXogOj0gdGFyZ2V0VXRpbCAtIHRvdGFsVXRpbAoJCQkJfTsKCQkJCXRvdGFsVXRpbCA6PSB0b3RhbFV0aWwgKyB6OwoJCQkJdGFza1NldC5hZGQhKHopCgkJCX07CgkJCXNldHMuYWRkISh0YXNrU2V0KQoJCX07CgkJc2V0cwoJfQ==",
  sl.annotateFunction(function (_self, _u, _m) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_u, 3n);
    let _umin = _at_2(__SplVar1, 1n);
    let _umax = _at_2(__SplVar1, 2n);
    let _targetUtil = _at_2(__SplVar1, 3n);
    let _sets = [];
    _timesRepeat_2(
      _m,
      sl.annotateFunction(function () {
        /* Statements */
        let _taskSet = [];
        let _totalUtil = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_totalUtil, _targetUtil);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _nextRandomFloat_3(_self, _umin, _umax);
            _ifTrue_2(
              _greaterThanSign_2(_plusSign_2(_z, _totalUtil), _targetUtil),
              sl.annotateFunction(function () {
                /* Statements */
                return _z = _hyphenMinus_2(_targetUtil, _totalUtil);
              }, []),
            );
            _totalUtil = _plusSign_2(_totalUtil, _z);
            return _addInPlace_2(_taskSet, _z);
          }, []),
        );
        return _addInPlace_2(_sets, _taskSet);
      }, []),
    );
    return _sets;
  }, ["self", "u", "m"]),
], [
  ["randomRealFixedSum"],
  ["self", "u", "shape"],
  "eyA6c2VsZiA6dSA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUuYWxsQnV0TGFzdDsKCQlsZXQgbSA9IGsucHJvZHVjdDsKCQlsZXQgbiA9IHNoYXBlLmxhc3Q7CgkJc2VsZi5zdGFmZm9yZHNBbGdvcml0aG0obiwgdSwgbSkucmVzaGFwZUxpc3QoaykKCX0=",
  sl.annotateFunction(function (_self, _u, _shape) {
    /* Statements */
    let _k = _allButLast_1(_shape);
    let _m = _product_1(_k);
    let _n = _last_1(_shape);
    return _reshapeList_2(_staffordsAlgorithm_4(_self, _n, _u, _m), _k);
  }, ["self", "u", "shape"]),
], [
  ["staffordsAlgorithm"],
  ["self", "n", "u", "nsets"],
  "eyA6c2VsZiA6biA6dSA6bnNldHMgfAoJCS8qIGh0dHBzOi8vZ2l0aHViLmNvbS9qbGVsbGkvdGFza2dlbi8gKi8KCQlsZXQgcmFuZ2UgPSB7IDppIDpqIDprIHwKCQkJUmFuZ2UoaSwgaiAtIGssIGspLkxpc3QKCQl9OwoJCWxldCBrID0gdS5mbG9vci5taW4obiAtIDEpOwoJCWxldCBzMSA9IHUgLSByYW5nZShrLCBrIC0gbiwgLTEpOwoJCWxldCBzMiA9IHJhbmdlKGsgKyBuLCBrLCAtMSkgLSB1OwoJCWxldCB0aW55ID0gc3lzdGVtLmZsb2F0RXBzaWxvbjsKCQlsZXQgaHVnZSA9IHN5c3RlbS5zbWFsbEludGVnZXJNYXg7CgkJbGV0IHcgPSBbbiwgbiArIDFdLnplcm9NYXRyaXg7CgkJbGV0IHQgPSBbbiAtIDEsIG5dLnplcm9NYXRyaXg7CgkJbGV0IG0gPSBuc2V0czsKCQlsZXQgeCA9IFtuLCBtXS56ZXJvTWF0cml4OwoJCWxldCBydCA9IHNlbGYucmFuZG9tUmVhbChbMCAxXSwgW24gLSAxLCBtXSk7CgkJbGV0IHJzID0gc2VsZi5yYW5kb21SZWFsKFswIDFdLCBbbiAtIDEsIG1dKTsKCQlsZXQgaiA9IExpc3QobSwgayArIDEpOwoJCWxldCBzbSA9IExpc3QobSwgMCk7CgkJbGV0IHByID0gTGlzdChtLCAxKTsKCQlsZXQgcyA9IExpc3QobSwgdSk7CgkJd1sxXVsyXSA6PSBodWdlOwoJCXJhbmdlKDIsIG4gKyAxLCAxKS5kbyB7IDppIHwKCQkJbGV0IHQxID0gdy5hdChpIC0gMiArIDEpLmF0QWxsKHJhbmdlKDEsIGkgKyAxLCAxKSArIDEpICogczEuYXRBbGwocmFuZ2UoMCwgaSwgMSkgKyAxKSAvIGk7CgkJCWxldCB0MiA9IHcuYXQoaSAtIDIgKyAxKS5hdEFsbChyYW5nZSgwLCBpLCAxKSArIDEpICogczIuYXRBbGwocmFuZ2UobiAtIGksIG4sIDEpICsgMSkgLyBpOwoJCQlsZXQgdDMgPSB0MSArIHQyICsgdGlueTsKCQkJbGV0IHQ0ID0gKHMyLmF0QWxsKHJhbmdlKG4gLSBpLCBuLCAxKSArIDEpID4gczEuYXRBbGwocmFuZ2UoMCwgaSwgMSkgKyAxKSkuYm9vbGU7CgkJCWxldCB0NSA9ICgodDIgLyB0MykgKiB0NCkgKyAoKDEgLSAodDEgLyB0MykpICogKDEgLSB0NCkpOwoJCQl3LmF0KGkgLSAxICsgMSkuYXRBbGxQdXRBbGwhKHJhbmdlKDEsIGkgKyAxLCAxKSArIDEsIHQxICsgdDIpOwoJCQl0LmF0KGkgLSAyICsgMSkuYXRBbGxQdXRBbGwhKHJhbmdlKDAsIGksIDEpICsgMSwgdDUpCgkJfTsKCQlyYW5nZShuIC0gMSwgMCwgLTEpLmRvIHsgOmkgfAoJCQlsZXQgZSA9IChydC5hdCgobiAtIGkpIC0gMSArIDEpIDw9IHQuYXQoaSAtIDEgKyAxKS5hdEFsbChqIC0gMSArIDEpKS5ib29sZTsKCQkJbGV0IHN4ID0gcnMuYXQoKG4gLSBpKSAtIDEgKyAxKSBeICgxIC8gaSk7CgkJCXNtIDo9IHNtICsgKCgxIC0gc3gpICogcHIgKiAocyAvIChpICsgMSkpKTsKCQkJcHIgOj0gc3ggKiBwcjsKCQkJeC5wdXQhKChuIC0gaSkgLSAxICsgMSwgc20gKyAocHIgKiBlKSk7CgkJCXMgOj0gcyAtIGU7CgkJCWogOj0gaiAtIGUKCQl9OwoJCXgucHV0IShuIC0gMSArIDEsIHNtICsgKHByICogcykpOwoJCXgudHJhbnNwb3NlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guc2h1ZmZsZShzZWxmKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _n, _u, _nsets) {
    /* Statements */
    let _range_3 = sl.annotateFunction(function (_i, _j, _k) {
      /* Statements */
      return _List_1(_Range_3(_i, _hyphenMinus_2(_j, _k), _k));
    }, ["i", "j", "k"]);
    sl.splArityCheck(_range_3, 3, "Initializer: _range_3");
    let _k = _min_2(_floor_1(_u), _hyphenMinus_2(_n, 1n));
    let _s1 = _hyphenMinus_2(_u, _range_3(_k, _hyphenMinus_2(_k, _n), -1n));
    let _s2 = _hyphenMinus_2(_range_3(_plusSign_2(_k, _n), _k, -1n), _u);
    let _tiny = _floatEpsilon_1(_system);
    let _huge = _smallIntegerMax_1(_system);
    let _w = _zeroMatrix_1([_n, _plusSign_2(_n, 1n)]);
    let _t = _zeroMatrix_1([_hyphenMinus_2(_n, 1n), _n]);
    let _m = _nsets;
    let _x = _zeroMatrix_1([_n, _m]);
    let _rt = _randomReal_3(_self, [0n, 1n], [_hyphenMinus_2(_n, 1n), _m]);
    let _rs = _randomReal_3(_self, [0n, 1n], [_hyphenMinus_2(_n, 1n), _m]);
    let _j = _List_2(_m, _plusSign_2(_k, 1n));
    let _sm = _List_2(_m, 0n);
    let _pr = _List_2(_m, 1n);
    let _s = _List_2(_m, _u);
    _putInPlace_3(_at_2(_w, 1n), 2n, _huge);
    _do_2(
      _range_3(2n, _plusSign_2(_n, 1n), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _t1 = _solidus_2(
          _asterisk_2(
            _atAll_2(
              _at_2(_w, _plusSign_2(_hyphenMinus_2(_i, 2n), 1n)),
              _plusSign_2(_range_3(1n, _plusSign_2(_i, 1n), 1n), 1n),
            ),
            _atAll_2(_s1, _plusSign_2(_range_3(0n, _i, 1n), 1n)),
          ),
          _i,
        );
        let _t2 = _solidus_2(
          _asterisk_2(
            _atAll_2(
              _at_2(_w, _plusSign_2(_hyphenMinus_2(_i, 2n), 1n)),
              _plusSign_2(_range_3(0n, _i, 1n), 1n),
            ),
            _atAll_2(
              _s2,
              _plusSign_2(_range_3(_hyphenMinus_2(_n, _i), _n, 1n), 1n),
            ),
          ),
          _i,
        );
        let _t3 = _plusSign_2(_plusSign_2(_t1, _t2), _tiny);
        let _t4 = _boole_1(
          _greaterThanSign_2(
            _atAll_2(
              _s2,
              _plusSign_2(_range_3(_hyphenMinus_2(_n, _i), _n, 1n), 1n),
            ),
            _atAll_2(_s1, _plusSign_2(_range_3(0n, _i, 1n), 1n)),
          ),
        );
        let _t5 = _plusSign_2(
          _asterisk_2(_solidus_2(_t2, _t3), _t4),
          _asterisk_2(
            _hyphenMinus_2(1n, _solidus_2(_t1, _t3)),
            _hyphenMinus_2(1n, _t4),
          ),
        );
        _atAllPutAllInPlace_3(
          _at_2(_w, _plusSign_2(_hyphenMinus_2(_i, 1n), 1n)),
          _plusSign_2(_range_3(1n, _plusSign_2(_i, 1n), 1n), 1n),
          _plusSign_2(_t1, _t2),
        );
        return _atAllPutAllInPlace_3(
          _at_2(_t, _plusSign_2(_hyphenMinus_2(_i, 2n), 1n)),
          _plusSign_2(_range_3(0n, _i, 1n), 1n),
          _t5,
        );
      }, ["i"]),
    );
    _do_2(
      _range_3(_hyphenMinus_2(_n, 1n), 0n, -1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _boole_1(
          _lessThanSignEqualsSign_2(
            _at_2(
              _rt,
              _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _i), 1n), 1n),
            ),
            _atAll_2(
              _at_2(_t, _plusSign_2(_hyphenMinus_2(_i, 1n), 1n)),
              _plusSign_2(_hyphenMinus_2(_j, 1n), 1n),
            ),
          ),
        );
        let _sx = _circumflexAccent_2(
          _at_2(
            _rs,
            _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _i), 1n), 1n),
          ),
          _solidus_2(1n, _i),
        );
        _sm = _plusSign_2(
          _sm,
          _asterisk_2(
            _asterisk_2(_hyphenMinus_2(1n, _sx), _pr),
            _solidus_2(_s, _plusSign_2(_i, 1n)),
          ),
        );
        _pr = _asterisk_2(_sx, _pr);
        _putInPlace_3(
          _x,
          _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _i), 1n), 1n),
          _plusSign_2(_sm, _asterisk_2(_pr, _e)),
        );
        _s = _hyphenMinus_2(_s, _e);
        return _j = _hyphenMinus_2(_j, _e);
      }, ["i"]),
    );
    _putInPlace_3(
      _x,
      _plusSign_2(_hyphenMinus_2(_n, 1n), 1n),
      _plusSign_2(_sm, _asterisk_2(_pr, _s)),
    );
    return _collect_2(
      _transpose_1(_x),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _shuffle_2(_each, _self);
      }, ["each"]),
    );
  }, ["self", "n", "u", "nsets"]),
], [
  ["uUnifastAlgorithm"],
  ["self", "n", "u"],
  "eyA6c2VsZiA6biA6dSB8CgkJbGV0IHV0aWxpemF0aW9ucyA9IExpc3QobiwgbmlsKTsKCQlsZXQgc3VtVSA9IHU7CgkJMS50b0RvKG4gLSAxKSB7IDppIHwKCQkJbGV0IHogPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQkJbGV0IG5leHRTdW1VID0gc3VtVSAqICh6IF4gKDEgLyAobiAtIGkpKSk7CgkJCXV0aWxpemF0aW9uc1tpXSA6PSBzdW1VIC0gbmV4dFN1bVU7CgkJCXN1bVUgOj0gbmV4dFN1bVUKCQl9OwoJCXV0aWxpemF0aW9uc1tuXSA6PSBzdW1VOwoJCXV0aWxpemF0aW9ucwoJfQ==",
  sl.annotateFunction(function (_self, _n, _u) {
    /* Statements */
    let _utilizations = _List_2(_n, null);
    let _sumU = _u;
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _z = _nextRandomFloat_1(_self);
        let _nextSumU = _asterisk_2(
          _sumU,
          _circumflexAccent_2(_z, _solidus_2(1n, _hyphenMinus_2(_n, _i))),
        );
        _putInPlace_3(_utilizations, _i, _hyphenMinus_2(_sumU, _nextSumU));
        return _sumU = _nextSumU;
      }, ["i"]),
    );
    _putInPlace_3(_utilizations, _n, _sumU);
    return _utilizations;
  }, ["self", "n", "u"]),
], [
  ["uUnifastDiscardAlgorithm"],
  ["self", "n", "u", "m"],
  "eyA6c2VsZiA6biA6dSA6bSB8CgkJbGV0IHNldHMgPSBbXTsKCQl7CgkJCXNldHMuc2l6ZSA8IG0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCB1dGlsaXphdGlvbnMgPSBbXTsKCQkJbGV0IHN1bVUgPSB1OwoJCQkxLnRvRG8obiAtIDEpIHsgOmkgfAoJCQkJbGV0IHogPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQkJCWxldCBuZXh0U3VtVSA9IHN1bVUgKiAoeiBeICgxIC8gKG4gLSBpKSkpOwoJCQkJdXRpbGl6YXRpb25zLmFkZCEoc3VtVSAtIG5leHRTdW1VKTsKCQkJCXN1bVUgOj0gbmV4dFN1bVUKCQkJfTsKCQkJdXRpbGl6YXRpb25zLmFkZCEoc3VtVSk7CgkJCXV0aWxpemF0aW9ucy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJZWFjaCA8PSAxCgkJCX0uaWZUcnVlIHsKCQkJCXNldHMuYWRkISh1dGlsaXphdGlvbnMpCgkJCX0KCQl9OwoJCXNldHMKCX0=",
  sl.annotateFunction(function (_self, _n, _u, _m) {
    /* Statements */
    let _sets = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_sets), _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _utilizations = [];
        let _sumU = _u;
        _toDo_3(
          1n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _z = _nextRandomFloat_1(_self);
            let _nextSumU = _asterisk_2(
              _sumU,
              _circumflexAccent_2(_z, _solidus_2(1n, _hyphenMinus_2(_n, _i))),
            );
            _addInPlace_2(_utilizations, _hyphenMinus_2(_sumU, _nextSumU));
            return _sumU = _nextSumU;
          }, ["i"]),
        );
        _addInPlace_2(_utilizations, _sumU);
        return _ifTrue_2(
          _allSatisfy_2(
            _utilizations,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _lessThanSignEqualsSign_2(_each, 1n);
            }, ["each"]),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_sets, _utilizations);
          }, []),
        );
      }, []),
    );
    return _sets;
  }, ["self", "n", "u", "m"]),
]]);
