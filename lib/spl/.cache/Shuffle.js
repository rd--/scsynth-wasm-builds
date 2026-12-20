_declareMethodList_3(["@RandomNumberGenerator"], "Shuffle", [[
  ["fisherYatesShuffleInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LnNpemUudG9CeURvKDJMLCAtMUwpIHsgOmVhY2ggfAoJCQlhTGlzdC5zd2FwV2l0aCEoCgkJCQllYWNoLAoJCQkJc2VsZi5uZXh0UmFuZG9tSW50ZWdlcigxTCwgZWFjaCkKCQkJKQoJCX07CgkJYUxpc3QKCX0=",
  function (_self, _aList) {
    _toByDo_4(_size_1(_aList), 2n, -1n, function (_each) {
      return _swapWithInPlace_3(
        _aList,
        _each,
        _nextRandomInteger_3(_self, 1n, _each),
      );
    });
    return _aList;
  },
], [
  ["sattoloShuffleInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBpID0gYUxpc3Quc2l6ZTsKCQl7CgkJCWkgPiAxTAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGogPSBzZWxmLm5leHRSYW5kb21JbnRlZ2VyKDFMLCBpIC0gMUwpOwoJCQlhTGlzdC5zd2FwV2l0aCEoaSwgaik7CgkJCWkgOj0gaSAtIDFMCgkJfTsKCQlhTGlzdAoJfQ==",
  function (_self, _aList) {
    let _i = _size_1(_aList);
    _whileTrue_2(function () {
      return _greaterThanSign_2(_i, 1n);
    }, function () {
      let _j = _nextRandomInteger_3(_self, 1n, _hyphenMinus_2(_i, 1n));
      _swapWithInPlace_3(_aList, _i, _j);
      return _i = _hyphenMinus_2(_i, 1n);
    });
    return _aList;
  },
]]);
_declareMethodList_3(["@Sequence"], "Shuffle", [[
  ["fisherYatesShuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlybmcuZmlzaGVyWWF0ZXNTaHVmZmxlIShzZWxmKQoJfQ==",
  function (_self, _rng) {
    return _fisherYatesShuffleInPlace_2(_rng, _self);
  },
], [
  ["fisherYatesShuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpc2hlcllhdGVzU2h1ZmZsZSEoc2VsZikKCX0=",
  function (_self) {
    return _fisherYatesShuffleInPlace_2(_system, _self);
  },
], [
  ["guyShuffle"],
  ["c"],
  "eyA6YyB8CgkJbGV0IG4gPSBjLnNpemU7CgkJbGV0IGQgPSBjICsrIChuICsgWzFMLCAyTF0pOwoJCWQucGFydGl0aW9uKG4gLy8gMkwgKyAxTCkucmV2ZXJzZS50cmFuc3Bvc2UuY2F0ZW5hdGUKCX0=",
  function (_c) {
    let _n = _size_1(_c);
    let _d = _plusSignPlusSign_2(_c, _plusSign_2(_n, [1n, 2n]));
    return _catenate_1(
      _transpose_1(
        _reverse_1(
          _partition_2(_d, _plusSign_2(_solidusSolidus_2(_n, 2n), 1n)),
        ),
      ),
    );
  },
], [
  ["inShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuLmlzT2RkLmlmIHsgKG4gLSAxTCkgLy8gMkwgfSB7IG4gLy8gMkwgfTsKCQlsZXQgcCA9IHNlbGYuY29weUZyb21UbygxTCwgbSk7CgkJbGV0IHEgPSBzZWxmLmNvcHlGcm9tVG8obSArIDFMLCBuKTsKCQlxLnJpZmZsZShwKQoJfQ==",
  function (_self) {
    let _n = _size_1(_self);
    let _m = _if_3(_isOdd_1(_n), function () {
      return _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
    }, function () {
      return _solidusSolidus_2(_n, 2n);
    });
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_q, _p);
  },
], [
  ["inShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHguaW5TaHVmZmxlOwoJCQluIDo9IG4gLSAxTAoJCX07CgkJeAoJfQ==",
  function (_self, _n) {
    let _x = _self;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_n, 0n);
    }, function () {
      _x = _inShuffle_1(_x);
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _x;
  },
], [
  ["klondikeShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBbXTsKCQlsZXQgaSA9IDFMOwoJCWxldCBqID0gc2VsZi5zaXplOwoJCXsKCQkJaSA8IGoKCQl9LndoaWxlVHJ1ZSB7CgkJCXIuYWRkRmlyc3QhKHNlbGZbal0pOwoJCQlyLmFkZEZpcnN0IShzZWxmW2ldKTsKCQkJaSA6PSBpICsgMUw7CgkJCWogOj0gaiAtIDFMCgkJfTsKCQkoaSA9IGopLmlmVHJ1ZSB7CgkJCXIuYWRkRmlyc3QhKHNlbGZbaV0pCgkJfTsKCQlyCgl9",
  function (_self) {
    let _r = [];
    let _i = 1n;
    let _j = _size_1(_self);
    _whileTrue_2(function () {
      return _lessThanSign_2(_i, _j);
    }, function () {
      _addFirstInPlace_2(_r, _at_2(_self, _j));
      _addFirstInPlace_2(_r, _at_2(_self, _i));
      _i = _plusSign_2(_i, 1n);
      return _j = _hyphenMinus_2(_j, 1n);
    });
    _ifTrue_2(_equalsSign_2(_i, _j), function () {
      return _addFirstInPlace_2(_r, _at_2(_self, _i));
    });
    return _r;
  },
], [
  ["klondikeShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgua2xvbmRpa2VTaHVmZmxlOwoJCQluIDo9IG4gLSAxTAoJCX07CgkJeAoJfQ==",
  function (_self, _n) {
    let _x = _self;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_n, 0n);
    }, function () {
      _x = _klondikeShuffle_1(_x);
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _x;
  },
], [
  ["milkShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbCgKCQkJc2VsZi5zaXplLm1pbGtTaHVmZmxlSW5kaWNlcwoJCSkKCX0=",
  function (_self) {
    return _atAll_2(_self, _milkShuffleIndices_1(_size_1(_self)));
  },
], [
  ["mongesShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCB0b3AgPSBmYWxzZTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQl0b3AuaWYgewoJCQkJYW5zd2VyLmFkZEZpcnN0IShlYWNoKQoJCQl9IHsKCQkJCWFuc3dlci5hZGRMYXN0IShlYWNoKQoJCQl9OwoJCQl0b3AgOj0gdG9wLm5vdAoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    let _top = false;
    _do_2(_self, function (_each) {
      _if_3(_top, function () {
        return _addFirstInPlace_2(_answer, _each);
      }, function () {
        return _addLastInPlace_2(_answer, _each);
      });
      return _top = _not_1(_top);
    });
    return _answer;
  },
], [
  ["mongesShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgubW9uZ2VzU2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  function (_self, _n) {
    let _x = _self;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_n, 0n);
    }, function () {
      _x = _mongesShuffle_1(_x);
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _x;
  },
], [
  ["outShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuLmlzT2RkLmlmIHsgKG4gKyAxTCkgLy8gMiB9IHsgbiAvLyAyIH07CgkJbGV0IHAgPSBzZWxmLmNvcHlGcm9tVG8oMUwsIG0pOwoJCWxldCBxID0gc2VsZi5jb3B5RnJvbVRvKG0gKyAxTCwgbik7CgkJcC5yaWZmbGUocSkKCX0=",
  function (_self) {
    let _n = _size_1(_self);
    let _m = _if_3(_isOdd_1(_n), function () {
      return _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
    }, function () {
      return _solidusSolidus_2(_n, 2n);
    });
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_p, _q);
  },
], [
  ["outShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHgub3V0U2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  function (_self, _n) {
    let _x = _self;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_n, 0n);
    }, function () {
      _x = _outShuffle_1(_x);
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _x;
  },
], [
  ["sattoloShuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlybmcuc2F0dG9sb1NodWZmbGUhKHNlbGYpCgl9",
  function (_self, _rng) {
    return _sattoloShuffleInPlace_2(_rng, _self);
  },
], [
  ["sattoloShuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNhdHRvbG9TaHVmZmxlIShzZWxmKQoJfQ==",
  function (_self) {
    return _sattoloShuffleInPlace_2(_system, _self);
  },
], [
  ["shuffle"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlzZWxmLmNvcHkuZmlzaGVyWWF0ZXNTaHVmZmxlIShybmcpCgl9",
  function (_self, _rng) {
    return _fisherYatesShuffleInPlace_2(_copy_1(_self), _rng);
  },
], [
  ["shuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmZpc2hlcllhdGVzU2h1ZmZsZSEKCX0=",
  function (_self) {
    return _fisherYatesShuffleInPlace_1(_copy_1(_self));
  },
], [
  ["shuffleInPlace"],
  ["self", "rng"],
  "eyA6c2VsZiA6cm5nIHwKCQlzZWxmLmZpc2hlcllhdGVzU2h1ZmZsZSEocm5nKQoJfQ==",
  function (_self, _rng) {
    return _fisherYatesShuffleInPlace_2(_self, _rng);
  },
], [
  ["shuffleInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXNoZXJZYXRlc1NodWZmbGUhCgl9",
  function (_self) {
    return _fisherYatesShuffleInPlace_1(_self);
  },
], [
  ["spiralShuffle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNvcHlMaXN0OwoJCWxldCBiID0gW107CgkJbGV0IGMgPSB0cnVlOwoJCXsKCQkJYS5pc0VtcHR5CgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IHggPSBhLnJlbW92ZUZpcnN0ITsKCQkJYy5pZiB7CgkJCQliLmFkZEZpcnN0ISh4KQoJCQl9IHsKCQkJCWEuYWRkTGFzdCEoeCkKCQkJfTsKCQkJYyA6PSBjLm5vdAoJCX07CgkJYgoJfQ==",
  function (_self) {
    let _a = _copyList_1(_self);
    let _b = [];
    let _c = true;
    _whileFalse_2(function () {
      return _isEmpty_1(_a);
    }, function () {
      let _x = _removeFirstInPlace_1(_a);
      _if_3(_c, function () {
        return _addFirstInPlace_2(_b, _x);
      }, function () {
        return _addLastInPlace_2(_a, _x);
      });
      return _c = _not_1(_c);
    });
    return _b;
  },
], [
  ["spiralShuffle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmOwoJCXsKCQkJbiA+IDBMCgkJfS53aGlsZVRydWUgewoJCQl4IDo9IHguc3BpcmFsU2h1ZmZsZTsKCQkJbiA6PSBuIC0gMUwKCQl9OwoJCXgKCX0=",
  function (_self, _n) {
    let _x = _self;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_n, 0n);
    }, function () {
      _x = _spiralShuffle_1(_x);
      return _n = _hyphenMinus_2(_n, 1n);
    });
    return _x;
  },
]]);
_declareMethodList_3(["Integer"], "Shuffle", [[
  ["milkShuffleIndices"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDI7CgkJbGV0IGEgPSBbMUwgLi4gbV0ucmV2ZXJzZTsKCQlsZXQgYiA9IFttICsgMUwgLi4gbl07CgkJKGEuc2l6ZSA+PSBiLnNpemUpLmlmIHsKCQkJYS5yaWZmbGUoYikKCQl9IHsKCQkJYi5yaWZmbGUoYSkKCQl9Cgl9",
  function (_n) {
    let _m = _solidusSolidus_2(_n, 2n);
    let _a = _reverse_1(_listRange_2(1n, _m));
    let _b = _listRange_2(_plusSign_2(_m, 1n), _n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_a), _size_1(_b)),
      function () {
        return _riffle_2(_a, _b);
      },
      function () {
        return _riffle_2(_b, _a);
      },
    );
  },
]]);
