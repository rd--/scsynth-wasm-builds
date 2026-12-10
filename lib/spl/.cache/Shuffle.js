_declareMethodList_3(["@RandomNumberGenerator"], "Shuffle", [[
  ["fisherYatesShuffleInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LnNpemUudG9CeURvKDJMLCAtMUwpIHsgOmVhY2ggfAoJCQlhTGlzdC5zd2FwV2l0aCEoCgkJCQllYWNoLAoJCQkJc2VsZi5uZXh0UmFuZG9tU21hbGxJbnRlZ2VyKDFMLCBlYWNoKQoJCQkpCgkJfTsKCQlhTGlzdAoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _toByDo_4(
      _size_1(_aList),
      2n,
      -1n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _swapWithInPlace_3(
          _aList,
          _each,
          _nextRandomSmallInteger_3(_self, 1n, _each),
        );
      }, ["each"]),
    );
    return _aList;
  }, ["self", "aList"]),
], [
  ["sattoloShuffleInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBpID0gYUxpc3Quc2l6ZTsKCQl7CgkJCWkgPiAxTAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGogPSBzZWxmLm5leHRSYW5kb21TbWFsbEludGVnZXIoMUwsIGkgLSAxTCk7CgkJCWFMaXN0LnN3YXBXaXRoIShpLCBqKTsKCQkJaSA6PSBpIC0gMUwKCQl9OwoJCWFMaXN0Cgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _i = _size_1(_aList);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_i, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _nextRandomSmallInteger_3(_self, 1n, _hyphenMinus_2(_i, 1n));
        _swapWithInPlace_3(_aList, _i, _j);
        return _i = _hyphenMinus_2(_i, 1n);
      }, []),
    );
    return _aList;
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["@Sequence"], "Shuffle", [[
  ["fisherYatesShuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlybmcuZmlzaGVyWWF0ZXNTaHVmZmxlIShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_rng, _self);
  }, ["self", "rng"]),
], [
  ["fisherYatesShuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpc2hlcllhdGVzU2h1ZmZsZSEoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_system, _self);
  }, ["self"]),
], [
  ["guyShuffle"],
  ["c"],
  "eyA6YyB8CgkJbGV0IG4gPSBjLnNpemU7CgkJbGV0IGQgPSBjICsrIChuICsgWzFMLCAyTF0pOwoJCWQucGFydGl0aW9uKG4gLy8gMkwgKyAxTCkucmV2ZXJzZS50cmFuc3Bvc2UuY2F0ZW5hdGUKCX0=",
  sl.annotateFunction(function (_c) {
    /* Statements */
    let _n = _size_1(_c);
    let _d = _plusSignPlusSign_2(_c, _plusSign_2(_n, [1n, 2n]));
    return _catenate_1(
      _transpose_1(
        _reverse_1(
          _partition_2(_d, _plusSign_2(_solidusSolidus_2(_n, 2n), 1n)),
        ),
      ),
    );
  }, ["c"]),
], [
  ["inShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuLmlzT2RkLmlmIHsgKG4gLSAxTCkgLy8gMkwgfSB7IG4gLy8gMkwgfTsKCQlsZXQgcCA9IHNlbGYuY29weUZyb21UbygxTCwgbSk7CgkJbGV0IHEgPSBzZWxmLmNvcHlGcm9tVG8obSArIDFMLCBuKTsKCQlxLnJpZmZsZShwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _if_3(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
    );
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_q, _p);
  }, ["self"]),
], [
  ["inShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHguaW5TaHVmZmxlOwoJCQluIDo9IG4gLSAxTAoJCX07CgkJeAoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _inShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
], [
  ["klondikeShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBbXTsKCQlsZXQgaSA9IDFMOwoJCWxldCBqID0gc2VsZi5zaXplOwoJCXsKCQkJaSA8IGoKCQl9LndoaWxlVHJ1ZSB7CgkJCXIuYWRkRmlyc3QhKHNlbGZbal0pOwoJCQlyLmFkZEZpcnN0IShzZWxmW2ldKTsKCQkJaSA6PSBpICsgMUw7CgkJCWogOj0gaiAtIDFMCgkJfTsKCQkoaSA9IGopLmlmVHJ1ZSB7CgkJCXIuYWRkRmlyc3QhKHNlbGZbaV0pCgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = [];
    let _i = 1n;
    let _j = _size_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _j);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addFirstInPlace_2(_r, _at_2(_self, _j));
        _addFirstInPlace_2(_r, _at_2(_self, _i));
        _i = _plusSign_2(_i, 1n);
        return _j = _hyphenMinus_2(_j, 1n);
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_i, _j),
      sl.annotateFunction(function () {
        /* Statements */
        return _addFirstInPlace_2(_r, _at_2(_self, _i));
      }, []),
    );
    return _r;
  }, ["self"]),
], [
  ["klondikeShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgua2xvbmRpa2VTaHVmZmxlOwoJCQluIDo9IG4gLSAxTAoJCX07CgkJeAoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _klondikeShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
], [
  ["milkShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbCgKCQkJc2VsZi5zaXplLm1pbGtTaHVmZmxlSW5kaWNlcwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atAll_2(_self, _milkShuffleIndices_1(_size_1(_self)));
  }, ["self"]),
], [
  ["mongesShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCB0b3AgPSBmYWxzZTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQl0b3AuaWYgewoJCQkJYW5zd2VyLmFkZEZpcnN0IShlYWNoKQoJCQl9IHsKCQkJCWFuc3dlci5hZGRMYXN0IShlYWNoKQoJCQl9OwoJCQl0b3AgOj0gdG9wLm5vdAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _top = false;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _if_3(
          _top,
          sl.annotateFunction(function () {
            /* Statements */
            return _addFirstInPlace_2(_answer, _each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_answer, _each);
          }, []),
        );
        return _top = _not_1(_top);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["mongesShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgubW9uZ2VzU2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _mongesShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
], [
  ["outShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuLmlzT2RkLmlmIHsgKG4gKyAxTCkgLy8gMiB9IHsgbiAvLyAyIH07CgkJbGV0IHAgPSBzZWxmLmNvcHlGcm9tVG8oMUwsIG0pOwoJCWxldCBxID0gc2VsZi5jb3B5RnJvbVRvKG0gKyAxTCwgbik7CgkJcC5yaWZmbGUocSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _if_3(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
    );
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_p, _q);
  }, ["self"]),
], [
  ["outShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgub3V0U2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _outShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
], [
  ["sattoloShuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlybmcuc2F0dG9sb1NodWZmbGUhKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _sattoloShuffleInPlace_2(_rng, _self);
  }, ["self", "rng"]),
], [
  ["sattoloShuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNhdHRvbG9TaHVmZmxlIShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sattoloShuffleInPlace_2(_system, _self);
  }, ["self"]),
], [
  ["shuffle"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlzZWxmLmNvcHkuZmlzaGVyWWF0ZXNTaHVmZmxlIShybmcpCgl9",
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_copy_1(_self), _rng);
  }, ["self", "rng"]),
], [
  ["shuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmZpc2hlcllhdGVzU2h1ZmZsZSEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["shuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlzZWxmLmZpc2hlcllhdGVzU2h1ZmZsZSEocm5nKQoJfQ==",
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_self, _rng);
  }, ["self", "rng"]),
], [
  ["shuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXNoZXJZYXRlc1NodWZmbGUhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_1(_self);
  }, ["self"]),
], [
  ["spiralShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNvcHlMaXN0OwoJCWxldCBiID0gW107CgkJbGV0IGMgPSB0cnVlOwoJCXsKCQkJYS5pc0VtcHR5CgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IHggPSBhLnJlbW92ZUZpcnN0ITsKCQkJYy5pZiB7CgkJCQliLmFkZEZpcnN0ISh4KQoJCQl9IHsKCQkJCWEuYWRkTGFzdCEoeCkKCQkJfTsKCQkJYyA6PSBjLm5vdAoJCX07CgkJYgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _copyList_1(_self);
    let _b = [];
    let _c = true;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_a);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _removeFirstInPlace_1(_a);
        _if_3(
          _c,
          sl.annotateFunction(function () {
            /* Statements */
            return _addFirstInPlace_2(_b, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_a, _x);
          }, []),
        );
        return _c = _not_1(_c);
      }, []),
    );
    return _b;
  }, ["self"]),
], [
  ["spiralShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHguc3BpcmFsU2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _spiralShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Shuffle", [[
  ["milkShuffleIndices"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDI7CgkJbGV0IGEgPSBbMUwgLi4gbV0ucmV2ZXJzZTsKCQlsZXQgYiA9IFttICsgMUwgLi4gbl07CgkJKGEuc2l6ZSA+PSBiLnNpemUpLmlmIHsKCQkJYS5yaWZmbGUoYikKCQl9IHsKCQkJYi5yaWZmbGUoYSkKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidusSolidus_2(_n, 2n);
    let _a = _reverse_1(_listRange_2(1n, _m));
    let _b = _listRange_2(_plusSign_2(_m, 1n), _n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_a), _size_1(_b)),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_b, _a);
      }, []),
    );
  }, ["n"]),
]]);
