_declareMethodList_3(["Integer", "@SmallInteger"], "Combinatorics", [[
  ["bellNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLmVycm9yKCdiZWxsTnVtYmVyOiBuIDwgMCcpCgkJfSB7CgkJCShzZWxmIDwgMkwpLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJbGV0IGxpc3QgPSBMaXN0KHNlbGYsIG5pbCk7CgkJCQlsaXN0WzFMXSA6PSAxTDsKCQkJCTJMLnRvRG8oc2VsZikgeyA6aSB8CgkJCQkJMUwudG9EbyhpIC0gMkwpIHsgOmogfAoJCQkJCQlsZXQgayA9IGkgLSBqIC0gMUw7CgkJCQkJCWxpc3Rba10gOj0gbGlzdFtrXSArIGxpc3RbaSAtIGpdCgkJCQkJfTsKCQkJCQlsaXN0W2ldIDo9IGxpc3RbMUxdICsgbGlzdFtpIC0gMUxdCgkJCQl9OwoJCQkJbGlzdFtzZWxmXQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "bellNumber: n < 0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _list = _List_2(_self, null);
            _putInPlace_3(_list, 1n, 1n);
            _toDo_3(
              2n,
              _self,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _toDo_3(
                  1n,
                  _hyphenMinus_2(_i, 2n),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    let _k = _hyphenMinus_2(_hyphenMinus_2(_i, _j), 1n);
                    return _putInPlace_3(
                      _list,
                      _k,
                      _plusSign_2(
                        _at_2(_list, _k),
                        _at_2(_list, _hyphenMinus_2(_i, _j)),
                      ),
                    );
                  }, ["j"]),
                );
                return _putInPlace_3(
                  _list,
                  _i,
                  _plusSign_2(
                    _at_2(_list, 1n),
                    _at_2(_list, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _at_2(_list, _self);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["bellStrings"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWJlbGxTdHJpbmdzRG8obikgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _bellStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["bellStringsDo"],
  ["n", "receive/1"],
  "eyA6biA6cmVjZWl2ZS8xIHwKCQlsZXQgd29yZCA9IExpc3QobiwgMEwpOwoJCWxldCBmb2N1cyA9IChuICsgMUwpLmlvdGE7CgkJbGV0IHN0YXJ0ID0gTGlzdChuLCAwTCk7CgkJbGV0IG1heGltYSA9IFtdOwoJCWxldCBmaXJzdCA9IExpc3QobiwgdHJ1ZSk7CgkJcmVjZWl2ZSh3b3JkKTsKCQl7CgkJCWZvY3VzWzFMXSA8IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBpbmRleCA9IGZvY3VzWzFMXTsKCQkJZm9jdXNbMUxdIDo9IDFMOwoJCQkod29yZFtpbmRleF0gPSBzdGFydFtpbmRleF0pLmlmIHsKCQkJCWxldCBtID0gMEw7CgkJCQlmaXJzdFtpbmRleF0uaWYgewoJCQkJCWZpcnN0W2luZGV4XSA6PSBmYWxzZQoJCQkJfSB7CgkJCQkJbWF4aW1hLmlzRW1wdHkuaWYgewoJCQkJCQltIDo9IDFMCgkJCQkJfSB7CgkJCQkJCW0gOj0gd29yZFttYXhpbWFbMUxdXQoJCQkJCX0KCQkJCX07CgkJCQl3b3JkW2luZGV4XSA6PSBtICsgMUw7CgkJCQkobSArIDFMICE9IDFMKS5pZlRydWUgewoJCQkJCW1heGltYS5hZGRGaXJzdCEoaW5kZXgpCgkJCQl9CgkJCX0gewoJCQkJKAoJCQkJCXdvcmRbaW5kZXhdID0gMkwgJiB7CgkJCQkJCXN0YXJ0W2luZGV4XSA9IDFMCgkJCQkJfQoJCQkJKS5pZiB7CgkJCQkJd29yZFtpbmRleF0gOj0gd29yZFtpbmRleF0gLSAyTDsKCQkJCQkobWF4aW1hWzFMXSA9IGluZGV4KS5pZlRydWUgewoJCQkJCQltYXhpbWEucmVtb3ZlRmlyc3QhCgkJCQkJfQoJCQkJfSB7CgkJCQkJd29yZFtpbmRleF0gOj0gd29yZFtpbmRleF0gLSAxTDsKCQkJCQkobWF4aW1hWzFMXSA9IGluZGV4KS5pZlRydWUgewoJCQkJCQltYXhpbWEucmVtb3ZlRmlyc3QhCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlyZWNlaXZlKHdvcmQpOwoJCQkoKHdvcmRbaW5kZXhdICsgc3RhcnRbaW5kZXhdKSA9IDFMKS5pZlRydWUgewoJCQkJZm9jdXNbaW5kZXhdIDo9IGZvY3VzW2luZGV4ICsgMUxdOwoJCQkJZm9jdXNbaW5kZXggKyAxTF0gOj0gaW5kZXggKyAxTDsKCQkJCXN0YXJ0W2luZGV4XSA6PSB3b3JkW2luZGV4XQoJCQl9CgkJfTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_n, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Function definition: _n, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    let _maxima = [];
    let _first = _List_2(_n, true);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = 0n;
            _if_3(
              _at_2(_first, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_first, _index, false);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEmpty_1(_maxima),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = 1n;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = _at_2(_word, _at_2(_maxima, 1n));
                  }, []),
                );
              }, []),
            );
            _putInPlace_3(_word, _index, _plusSign_2(_m, 1n));
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_plusSign_2(_m, 1n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addFirstInPlace_2(_maxima, _index);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "receive/1"]),
], [
  ["binaryCombinations"],
  ["s", "t"],
  "eyA6cyA6dCB8CgkJbGV0IHIgPSBbXTsKCQliaW5hcnlDb21iaW5hdGlvbnNEbyhzLCB0KSB7IDpiIHwKCQkJci5hZGQhKGIuY29weSkKCQl9OwoJCXIKCX0=",
  sl.annotateFunction(function (_s, _t) {
    /* Statements */
    let _r = [];
    _binaryCombinationsDo_3(
      _s,
      _t,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _addInPlace_2(_r, _copy_1(_b));
      }, ["b"]),
    );
    return _r;
  }, ["s", "t"]),
], [
  ["binaryCombinationsDo"],
  ["s", "t", "visit/1"],
  "eyA6cyA6dCA6dmlzaXQvMSB8CgkJbGV0IG4gPSBzICsgdDsKCQlsZXQgYiA9IExpc3QodCwgMSkgKysgTGlzdChzLCAwKTsKCQlsZXQgeCA9IHQ7CgkJbGV0IHkgPSB0OwoJCXZpc2l0KGIpOwoJCXsgeCA8IG4gfS53aGlsZVRydWUgewoJCQliW3hdIDo9IDA7CgkJCWJbeV0gOj0gMTsKCQkJeCA6PSB4ICsgMTsKCQkJeSA6PSB5ICsgMTsKCQkJKGJbeF0gPSAwKS5pZlRydWUgewoJCQkJYlt4XSA6PSAxOwoJCQkJYlsxXSA6PSAwOwoJCQkJKHkgPiAyKS5pZlRydWUgewoJCQkJCXggOj0gMgoJCQkJfTsKCQkJCXkgOj0gMQoJCQl9OwoJCQl2aXNpdChiKQoJCX0KCX0=",
  sl.annotateFunction(function (_s, _t, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _s, _t, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_s, _t);
    let _b = _plusSignPlusSign_2(_List_2(_t, 1n), _List_2(_s, 0n));
    let _x = _t;
    let _y = _t;
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_b, _x, 0n);
        _putInPlace_3(_b, _y, 1n);
        _x = _plusSign_2(_x, 1n);
        _y = _plusSign_2(_y, 1n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_b, _x), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_b, _x, 1n);
            _putInPlace_3(_b, 1n, 0n);
            _ifTrue_2(
              _greaterThanSign_2(_y, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = 2n;
              }, []),
            );
            return _y = 1n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["s", "t", "visit/1"]),
], [
  ["braceletCount"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHQxID0gMDsKCQkxLnRvRG8obikgeyA6ZCB8CgkJCSgobiAlIGQpID0gMCkuaWZUcnVlIHsKCQkJCXQxIDo9IHQxICsgKGQuZXVsZXJQaGkgKiAoayBeIChuIC8vIGQpKSkKCQkJfQoJCX07CgkJbi5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IG4gLy8gMjsKCQkJKHQxICsgKG0gKiAoMSArIGspICogKGsgXiBtKSkpIC8vICgyICogbikKCQl9IHsKCQkJKHQxICsgKG4gKiAoayBeICgobiArIDEpIC8vIDIpKSkpIC8vICgyICogbikKCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _t1 = 0n;
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_percentSign_2(_n, _d), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t1 = _plusSign_2(
              _t1,
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
            );
          }, []),
        );
      }, ["d"]),
    );
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_n, 2n);
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _asterisk_2(_m, _plusSign_2(1n, _k)),
              _circumflexAccent_2(_k, _m),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _n,
              _circumflexAccent_2(
                _k,
                _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
              ),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n", "k"]),
], [
  ["bracelets"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWJyYWNlbGV0c0RvKG4sIGspIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _braceletsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["braceletsDo"],
  ["n", "k", "receive/1"],
  "eyA6biA6ayA6cmVjZWl2ZS8xIHwKCQkvKiBodHRwczovL3d3dy5qYXNvbmRhdmllcy5jb20vbmVja2xhY2VzL25lY2tsYWNlcy5qcyAqLwoJCTxwcmltaXRpdmU6CgkJbGV0IG4gPSBzbC50b0Zsb2F0KF9uKTsKCQlsZXQgayA9IHNsLnRvRmxvYXQoX2spOwoJCWxldCBhID0gW107CgkJbGV0IGkgPSAtMTsKCQlmdW5jdGlvbiBjaGVja1Jldih0LCBpKSB7CgkJCXdoaWxlICgrK2kgPCAodCArIDEpIC8gMiArIDEpIHsKCQkJCWlmIChhW2ldIDwgYVt0IC0gaSArIDFdKSB7CgkJCQkJcmV0dXJuIDA7CgkJCQl9CgkJCQlpZiAoYVtpXSA+IGFbdCAtIGkgKyAxXSkgewoJCQkJCXJldHVybiAtMTsKCQkJCX0KCQkJfQoJCQlyZXR1cm4gMTsKCQl9CgkJZnVuY3Rpb24gZ2VuQnJhY2VsZXRzKHQsIHAsIHIsIHUsIHYsIHJzKSB7CgkJCWlmICh0IC0gMSA+IChuIC0gcikgLyAyICsgcikgewoJCQkJaWYgKGFbdCAtIDFdID4gYVtuIC0gdCArIDIgKyByXSkgewoJCQkJCXJzID0gZmFsc2U7CgkJCQl9IGVsc2UgaWYgKGFbdCAtIDFdIDwgYVtuIC0gdCArIDIgKyByXSkgewoJCQkJCXJzID0gdHJ1ZTsKCQkJCX0KCQkJfQoJCQlpZiAodCA+IG4pIHsKCQkJCWlmICghcnMgJiYgbiAlIHAgPT09IDApIHsKCQkJCQlfcmVjZWl2ZV8xKGEuc2xpY2UoMSkpOwoJCQkJfQoJCQl9IGVsc2UgewoJCQkJYVt0XSA9IGFbdCAtIHBdOwoJCQkJdiA9IGFbdF0gPT09IGFbMV0gPyB2ICsgMSA6IDA7CgkJCQlpZiAodSA9PT0gLTEgJiYgYVt0IC0gMV0gIT09IGFbMV0pIHsKCQkJCQl1ID0gciA9IHQgLSAyOwoJCQkJfQoJCQkJaWYgKHUgPT09IC0xIHx8IHQgIT09IG4gfHwgYVtuXSAhPT0gYVsxXSkgewoJCQkJCWlmICh1ID09PSB2KSB7CgkJCQkJCWxldCByZXYgPSBjaGVja1Jldih0LCB1KTsKCQkJCQkJaWYgKHJldiAhPT0gLTEpIHsKCQkJCQkJCWdlbkJyYWNlbGV0cyh0ICsgMSwgcCwgcmV2ID8gdCA6IHIsIHUsIHYsIHJldiA/IGZhbHNlIDogcnMpOwoJCQkJCQl9CgkJCQkJfSBlbHNlIHsKCQkJCQkJZ2VuQnJhY2VsZXRzKHQgKyAxLCBwLCByLCB1LCB2LCBycyk7CgkJCQkJfQoJCQkJfQoJCQkJZm9yIChsZXQgaiA9IGFbdCAtIHBdICsgMTsgaiA8IGs7IGorKykgewoJCQkJCWFbdF0gPSBqOwoJCQkJCWlmICh0ID09PSAxKSB7CgkJCQkJCS8qIEVycmF0YTogaHR0cHM6Ly93d3cuc29jcy51b2d1ZWxwaC5jYS9+c2F3YWRhL3B1Yi5odG1sICovCgkJCQkJCWdlbkJyYWNlbGV0cyh0ICsgMSwgdCwgMSwgMSwgMSwgcnMpOwoJCQkJCX0gewoJCQkJCQlnZW5CcmFjZWxldHModCArIDEsIHQgLCByLCB1LCAwLCBycyk7CgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJCXdoaWxlICgrK2kgPCBuKSB7CgkJCWFbaV0gPSAwOwoJCX0KCQlyZXR1cm4gZ2VuQnJhY2VsZXRzKDEsIDEsIDEsIC0xLCAwLCBmYWxzZSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Function definition: _n, _k, _receive_1",
    ); /* Primitive */
    let n = sl.toFloat(_n);
    let k = sl.toFloat(_k);
    let a = [];
    let i = -1;
    function checkRev(t, i) {
      while (++i < (t + 1) / 2 + 1) {
        if (a[i] < a[t - i + 1]) {
          return 0;
        }
        if (a[i] > a[t - i + 1]) {
          return -1;
        }
      }
      return 1;
    }
    function genBracelets(t, p, r, u, v, rs) {
      if (t - 1 > (n - r) / 2 + r) {
        if (a[t - 1] > a[n - t + 2 + r]) {
          rs = false;
        } else if (a[t - 1] < a[n - t + 2 + r]) {
          rs = true;
        }
      }
      if (t > n) {
        if (!rs && n % p === 0) {
          _receive_1(a.slice(1));
        }
      } else {
        a[t] = a[t - p];
        v = a[t] === a[1] ? v + 1 : 0;
        if (u === -1 && a[t - 1] !== a[1]) {
          u = r = t - 2;
        }
        if (u === -1 || t !== n || a[n] !== a[1]) {
          if (u === v) {
            let rev = checkRev(t, u);
            if (rev !== -1) {
              genBracelets(t + 1, p, rev ? t : r, u, v, rev ? false : rs);
            }
          } else {
            genBracelets(t + 1, p, r, u, v, rs);
          }
        }
        for (let j = a[t - p] + 1; j < k; j++) {
          a[t] = j;
          if (t === 1) {
            /* Errata: https://www.socs.uoguelph.ca/~sawada/pub.html */
            genBracelets(t + 1, t, 1, 1, 1, rs);
          }
          {
            genBracelets(t + 1, t, r, u, 0, rs);
          }
        }
      }
    }
    while (++i < n) {
      a[i] = 0;
    }
    return genBracelets(1, 1, 1, -1, 0, false);
  }, ["n", "k", "receive/1"]),
], [
  ["catalanStrings"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWNhdGFsYW5TdHJpbmdzRG8obiwgaykgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _catalanStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["catalanStringsDo"],
  ["n", "k", "receive/1"],
  "eyA6biA6ayA6cmVjZWl2ZS8xIHwKCQlsZXQgd29yZCA9IExpc3QobiwgMCk7CgkJbGV0IGZvY3VzID0gKG4gKyAxKS5pb3RhOwoJCWxldCBzdGFydCA9IExpc3QobiwgMCk7CgkJcmVjZWl2ZSh3b3JkKTsKCQl7IGZvY3VzWzFdIDwgbiB9LndoaWxlVHJ1ZSB7CgkJCWxldCBpbmRleCA9IGZvY3VzWzFdOwoJCQlmb2N1c1sxXSA6PSAxOwoJCQkod29yZFtpbmRleF0gPSBzdGFydFtpbmRleF0pLmlmIHsKCQkJCSh3b3JkW2luZGV4XSA9IDEgJiB7IHdvcmRbaW5kZXggKyAxXSA9IDAgJiB7IGsgPSAyIH0gfSkuaWYgewoJCQkJCXdvcmRbaW5kZXhdIDo9IDAKCQkJCX0gewoJCQkJCXdvcmRbaW5kZXhdIDo9IHdvcmRbaW5kZXggKyAxXSArIGsgLSAxCgkJCQl9CgkJCX0gewoJCQkJKHdvcmRbaW5kZXhdID0gMiAmIHsgc3RhcnRbaW5kZXhdID0gMSB9KS5pZiB7CgkJCQkJd29yZFtpbmRleF0gOj0gd29yZFtpbmRleF0gLSAyCgkJCQl9IHsKCQkJCQl3b3JkW2luZGV4XSA6PSB3b3JkW2luZGV4XSAtIDEKCQkJCX0KCQkJfTsKCQkJcmVjZWl2ZSh3b3JkKTsKCQkJKCh3b3JkW2luZGV4XSArIHN0YXJ0W2luZGV4XSkgPSAxKS5pZlRydWUgewoJCQkJZm9jdXNbaW5kZXhdIDo9IGZvY3VzW2luZGV4ICsgMV07CgkJCQlmb2N1c1tpbmRleCArIDFdIDo9IGluZGV4ICsgMTsKCQkJCXN0YXJ0W2luZGV4XSA6PSB3b3JkW2luZGV4XQoJCQl9CgkJfTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Function definition: _n, _k, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_word, _plusSign_2(_index, 1n)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_k, 2n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_word, _index, 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(
                    _plusSign_2(_at_2(_word, _plusSign_2(_index, 1n)), _k),
                    1n,
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "receive/1"]),
], [
  ["eulerianNumber"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJMEwudG8obSkuc3VtIHsgOmkgfAoJCQkoLTFMIF4gaSkKCQkJKgoJCQliaW5vbWlhbChuICsgMUwsIGkpCgkJCSoKCQkJKChtICsgMUwgLSBpKSBeIG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _m),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _i),
            _binomial_2(_plusSign_2(_n, 1n), _i),
          ),
          _circumflexAccent_2(_hyphenMinus_2(_plusSign_2(_m, 1n), _i), _n),
        );
      }, ["i"]),
    );
  }, ["n", "m"]),
], [
  ["eulerianNumberSecondOrder"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJMEwudG8obiAtIG0pLnN1bSB7IDprIHwKCQkJKC0xTCBeIChuICsgaykpCgkJCSoKCQkJYmlub21pYWwoMkwgKiBuICsgMUwsIGspCgkJCSoKCQkJc3RpcmxpbmdTMSgyTCAqIG4gLSBtIC0gayArIDFMLCBuIC0gbSAtIGsgKyAxTCkKCQl9Cgl9",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, _m)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _plusSign_2(_n, _k)),
            _binomial_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _k),
          ),
          _stirlingS1_2(
            _plusSign_2(
              _hyphenMinus_2(_hyphenMinus_2(_asterisk_2(2n, _n), _m), _k),
              1n,
            ),
            _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _m), _k), 1n),
          ),
        );
      }, ["k"]),
    );
  }, ["n", "m"]),
], [
  ["fibonacciFactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maWJvbmFjY2lTZXF1ZW5jZS5hbGxCdXRGaXJzdC5wcm9kdWN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_allButFirst_1(_fibonacciSequence_1(_self)));
  }, ["self"]),
], [
  ["gaussFactorial"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJMUwudG8obSkuc2VsZWN0IHsgOmkgfAoJCQlnY2QoaSwgbikgPSAxCgkJfS5wcm9kdWN0Cgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _m),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(_gcd_2(_i, _n), 1n);
        }, ["i"]),
      ),
    );
  }, ["m", "n"]),
], [
  ["gaussFactorial"],
  ["n"],
  "eyA6biB8CgkJMUwudG8obikuc2VsZWN0IHsgOmkgfAoJCQluLmlzQ29wcmltZShpKQoJCX0ucHJvZHVjdAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isCoprime_2(_n, _i);
        }, ["i"]),
      ),
    );
  }, ["n"]),
], [
  ["hyperfactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9uZSA9IHNlbGYub25lOwoJCXNlbGYuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJb25lLnRvKHNlbGYpLmNvbGxlY3QgeyA6ayB8CgkJCQlrIF4gawoJCQl9LnByb2R1Y3QKCQl9IHsKCQkJc2VsZi51bmltcGxlbWVudGVkQ2FzZSgnaHlwZXJmYWN0b3JpYWwnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _one = _one_1(_self);
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_1(
          _collect_2(
            _to_2(_one, _self),
            sl.annotateFunction(function (_k) {
              /* Statements */
              return _circumflexAccent_2(_k, _k);
            }, ["k"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "hyperfactorial");
      }, []),
    );
  }, ["self"]),
], [
  ["integerDoubleFactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZi5pc09kZC5pZiB7CgkJCQkoc2VsZiArIDJMKS5pbnRlZ2VyRG91YmxlRmFjdG9yaWFsIC8gKHNlbGYgKyAyTCkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdAaW50ZWdlckRvdWJsZUZhY3RvcmlhbDogbmVnYXRpdmUgZXZlbicpCgkJCX0KCQl9IHsKCQkJKHNlbGYgPD0gM0wpLmlmIHsKCQkJCXNlbGYubWF4KDFMKQoJCQl9IHsKCQkJCXNlbGYgKiAoc2VsZiAtIDJMKS5pbnRlZ2VyRG91YmxlRmFjdG9yaWFsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _integerDoubleFactorial_1(_plusSign_2(_self, 2n)),
              _plusSign_2(_self, 2n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "@integerDoubleFactorial: negative even");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _max_2(_self, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _self,
              _integerDoubleFactorial_1(_hyphenMinus_2(_self, 2n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["integerFactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ2ludGVnZXJGYWN0b3JpYWw6IG5vdCB2YWxpZCBmb3IgbmVnYXRpdmUgaW50ZWdlcnMnKQoJCX07CgkJKHNlbGYgPD0gMUwpLmlmIHsKCQkJMUwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IDFMOwoJCQkxTC50b0RvKHNlbGYpIHsgOmVhY2ggfAoJCQkJYW5zd2VyIDo9IGFuc3dlciAqIGVhY2gKCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "integerFactorial: not valid for negative integers",
        );
      }, []),
    );
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = 1n;
        _toDo_3(
          1n,
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _answer = _asterisk_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["involutionNumber"],
  ["n"],
  "eyA6biB8CgkJMEwudG8obiAvLyAyTCkuc3VtIHsgOmsgfAoJCQkoKDJMICogaykgLSAxTCkuZG91YmxlRmFjdG9yaWFsICogaW50ZWdlckJpbm9taWFsKG4sIDJMICogaykKCQl9LkwKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _L_1(
      _sum_2(
        _to_2(0n, _solidusSolidus_2(_n, 2n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
            _integerBinomial_2(_n, _asterisk_2(2n, _k)),
          );
        }, ["k"]),
      ),
    );
  }, ["n"]),
], [
  ["kempnerFunction"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAxTDsKCQl7CgkJCW0uIS5kaXZpc2libGUobikKCQl9LndoaWxlRmFsc2UgewoJCQltIDo9IG0gKyAxTAoJCX07CgkJbQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = 1n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_exclamationMark_1(_m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
], [
  ["motzkinWords"],
  ["t", "s"],
  "eyA6dCA6cyB8CgkJKHMgPSAwKS5pZiB7CgkJCVtMaXN0KHQsIDEpXQoJCX0gewoJCQlsZXQgciA9IFtdOwoJCQltb3R6a2luV29yZHNEbyh0LCBzKSB7IDpiIHwKCQkJCXIuYWRkIShiLmNvcHkpCgkJCX07CgkJCXIKCQl9Cgl9",
  sl.annotateFunction(function (_t, _s) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_s, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_t, 1n)];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = [];
        _motzkinWordsDo_3(
          _t,
          _s,
          sl.annotateFunction(function (_b) {
            /* Statements */
            return _addInPlace_2(_r, _copy_1(_b));
          }, ["b"]),
        );
        return _r;
      }, []),
    );
  }, ["t", "s"]),
], [
  ["motzkinWordsDo"],
  ["t", "s", "visit/1"],
  "eyA6dCA6cyA6dmlzaXQvMSB8CgkJbGV0IG4gPSAoMiAqIHMpICsgdDsKCQlsZXQgYiA9IExpc3QocywgMikgKysgTGlzdCh0LCAxKSArKyBMaXN0KHMsIDApOwoJCWxldCB4ID0gbiAtIDE7CgkJbGV0IHkgPSB0ICsgcyArIDE7CgkJbGV0IHogPSBzICsgMTsKCQl2aXNpdChiKTsKCQl7IHggPCAobiAtIDEpIHwgeyBiW3hdIDwgMiB9IH0ud2hpbGVUcnVlIHsKCQkJbGV0IHAgPSBuaWw7CgkJCWxldCBxID0gYlt4IC0gMV07CgkJCWxldCByID0gYlt4XTsKCQkJKCh4ICsgMSkgPD0gbikuaWZUcnVlIHsKCQkJCXAgOj0gYlt4ICsgMV0KCQkJfTsKCQkJYlt4XSA6PSBiW3ggLSAxXTsKCQkJYlt5XSA6PSBiW3kgLSAxXTsKCQkJKHogPiAxKS5pZlRydWUgewoJCQkJYlt6XSA6PSBiW3ogLSAxXQoJCQl9OwoJCQliWzFdIDo9IHI7CgkJCXkgOj0geSArIDE7CgkJCXogOj0geiArIDE7CgkJCXggOj0geCArIDE7CgkJCShwID0gMCkuaWYgewoJCQkJKCh6IC0gMikgPiAoeCAtIHkpKS5pZiB7CgkJCQkJYlsxXSA6PSAyOwoJCQkJCWJbMl0gOj0gMDsKCQkJCQliW3hdIDo9IHI7CgkJCQkJeiA6PSAyOwoJCQkJCXkgOj0gMjsKCQkJCQl4IDo9IDMKCQkJCX0gewoJCQkJCXggOj0geCArIDEKCQkJCX0KCQkJfSB7CgkJCQkoeCA8PSBuICYgeyBxID49IGJbeF0gfSkuaWZUcnVlIHsKCQkJCQliW3hdIDo9IDI7CgkJCQkJYlt4IC0gMV0gOj0gMTsKCQkJCQliWzFdIDo9IDE7CgkJCQkJeiA6PSAxCgkJCQl9CgkJCX07CgkJCShiWzJdID4gYlsxXSkuaWZUcnVlIHsKCQkJCXogOj0gMTsKCQkJCXkgOj0gMjsKCQkJCXggOj0gMgoJCQl9OwoJCQl2aXNpdChiKQoJCX0KCX0=",
  sl.annotateFunction(function (_t, _s, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _t, _s, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_asterisk_2(2n, _s), _t);
    let _b = _plusSignPlusSign_2(
      _plusSignPlusSign_2(_List_2(_s, 2n), _List_2(_t, 1n)),
      _List_2(_s, 0n),
    );
    let _x = _hyphenMinus_2(_n, 1n);
    let _y = _plusSign_2(_plusSign_2(_t, _s), 1n);
    let _z = _plusSign_2(_s, 1n);
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _lessThanSign_2(_x, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_b, _x), 2n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = null;
        let _q = _at_2(_b, _hyphenMinus_2(_x, 1n));
        let _r = _at_2(_b, _x);
        _ifTrue_2(
          _lessThanSignEqualsSign_2(_plusSign_2(_x, 1n), _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _p = _at_2(_b, _plusSign_2(_x, 1n));
          }, []),
        );
        _putInPlace_3(_b, _x, _at_2(_b, _hyphenMinus_2(_x, 1n)));
        _putInPlace_3(_b, _y, _at_2(_b, _hyphenMinus_2(_y, 1n)));
        _ifTrue_2(
          _greaterThanSign_2(_z, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_b, _z, _at_2(_b, _hyphenMinus_2(_z, 1n)));
          }, []),
        );
        _putInPlace_3(_b, 1n, _r);
        _y = _plusSign_2(_y, 1n);
        _z = _plusSign_2(_z, 1n);
        _x = _plusSign_2(_x, 1n);
        _if_3(
          _equalsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(
                _hyphenMinus_2(_z, 2n),
                _hyphenMinus_2(_x, _y),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, 1n, 2n);
                _putInPlace_3(_b, 2n, 0n);
                _putInPlace_3(_b, _x, _r);
                _z = 2n;
                _y = 2n;
                return _x = 3n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _plusSign_2(_x, 1n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSignEqualsSign_2(_q, _at_2(_b, _x));
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, _x, 2n);
                _putInPlace_3(_b, _hyphenMinus_2(_x, 1n), 1n);
                _putInPlace_3(_b, 1n, 1n);
                return _z = 1n;
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_at_2(_b, 2n), _at_2(_b, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            _z = 1n;
            _y = 2n;
            return _x = 2n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["t", "s", "visit/1"]),
], [
  ["necklaceCount"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0xpc3QuaWYgewoJCQlsZXQgW21dID0gazsKCQkJbi5kaXZpc29ycy5zdW0geyA6ZCB8CgkJCQlkLmV1bGVyUGhpICogc3RpcmxpbmdTMihuIC8vIGQsIG0pICogbS5mYWN0b3JpYWwKCQkJfSAvLyBuCgkJfSB7CgkJCW4uZGl2aXNvcnMuc3VtIHsgOmQgfAoJCQkJZC5ldWxlclBoaSAqIChrIF4gKG4gLy8gZCkpIC8gbgoJCQl9LkwKCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isList_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_k, 1n);
        let _m = _at_2(__SplVar1, 1n);
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_n),
            sl.annotateFunction(function (_d) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _eulerPhi_1(_d),
                  _stirlingS2_2(_solidusSolidus_2(_n, _d), _m),
                ),
                _factorial_1(_m),
              );
            }, ["d"]),
          ),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _L_1(_sum_2(
          _divisors_1(_n),
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
              _n,
            );
          }, ["d"]),
        ));
      }, []),
    );
  }, ["n", "k"]),
], [
  ["necklaces"],
  ["n", "k"],
  "eyA6biBTbWFsbEludGVnZXIgOmsgU21hbGxJbnRlZ2VyIHwKCQl1bmNoZWNrZWROZWNrbGFjZXMobiwgaykuTAoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    _n = _SmallInteger_1(_n);
    _k = _SmallInteger_1(_k);
    return _L_1(_uncheckedNecklaces_2(_n, _k));
  }, ["n", "k"]),
], [
  ["polygonalNumber"],
  ["r"],
  "eyA6ciB8CgkJeyA6biB8CgkJCW4gKiAobiAqIChyIC0gMkwpIC0gciArIDRMKSAvLyAyTAoJCX0KCX0=",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _solidusSolidus_2(
        _asterisk_2(
          _n,
          _plusSign_2(
            _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
            4n,
          ),
        ),
        2n,
      );
    }, ["n"]);
  }, ["r"]),
], [
  ["polygonalNumber"],
  ["r", "n"],
  "eyA6ciA6biB8CgkJbiAqIChuICogKHIgLSAyTCkgLSByICsgNEwpIC8vIDJMCgl9",
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _asterisk_2(
        _n,
        _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
          4n,
        ),
      ),
      2n,
    );
  }, ["r", "n"]),
], [
  ["restrictedGrowthStrings"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4ucmVzdHJpY3RlZEdyb3d0aFN0cmluZ3NEbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaC5jb3B5KQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["restrictedGrowthStrings"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXJlc3RyaWN0ZWRHcm93dGhTdHJpbmdzRG8obiwgaykgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["restrictedGrowthStringsDo"],
  ["n", "f/1"],
  "eyA6biA6Zi8xIHwKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vZ3N0YW1hdGVsYXQvcGFydGl0aW9ucy1lbnVtZXJhdGlvbi9ibG9iL21hc3Rlci92LmNwcCAqLwoJCWxldCBhID0gTGlzdChuLCAxKTsKCQlsZXQgYiA9IExpc3QobiwgMSk7CgkJbGV0IHIgPSB0cnVlOwoJCWYoYSk7CgkJeyByIH0ud2hpbGVUcnVlIHsKCQkJbGV0IGMgPSBuOwoJCQl7IGFbY10gPSBuIHwgeyBhW2NdID4gYltjXSB9IH0ud2hpbGVUcnVlIHsKCQkJCWMgOj0gYyAtIDEKCQkJfTsKCQkJKGMgPSAxKS5pZiB7CgkJCQlyIDo9IGZhbHNlCgkJCX0gewoJCQkJYVtjXSA6PSBhW2NdICsgMTsKCQkJCShjICsgMSkudG9EbyhuKSB7IDppIHwKCQkJCQlhW2ldIDo9IDE7CgkJCQkJYltpXSA6PSBtYXgoYVtpIC0gMV0sIGJbaSAtIDFdKQoJCQkJfTsKCQkJCWYoYSkKCQkJfQoJCX07CgkJbmlsCgl9",
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _n, _f_1"); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_at_2(_a, _c), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _c = _hyphenMinus_2(_c, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _r = false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
            _toDo_3(
              _plusSign_2(_c, 1n),
              _n,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _putInPlace_3(_a, _i, 1n);
                return _putInPlace_3(
                  _b,
                  _i,
                  _max_2(
                    _at_2(_a, _hyphenMinus_2(_i, 1n)),
                    _at_2(_b, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "f/1"]),
], [
  ["restrictedGrowthStringsDo"],
  ["n", "k", "f/1"],
  "eyA6biA6ayA6Zi8xIHwKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vZ3N0YW1hdGVsYXQvcGFydGl0aW9ucy1lbnVtZXJhdGlvbi9ibG9iL21hc3Rlci94LmNwcCAqLwoJCWxldCBhID0gTGlzdChuLCAxKTsKCQlsZXQgYiA9IExpc3QobiwgMSk7CgkJbGV0IHIgPSB0cnVlOwoJCWxldCBtID0gLTE7CgkJKG4gLSAxKS5kb3duVG9EbyhuIC0gayArIDEpIHsgOmkgfAoJCQlsZXQgeCA9IGsgLSBuICsgaSArIDE7CgkJCWFbaSArIDFdIDo9IHg7CgkJCWJbaSArIDFdIDo9IHggLSAxCgkJfTsKCQlmKGEpOwoJCXsgciB9LndoaWxlVHJ1ZSB7CgkJCWxldCBtID0gbmlsOwoJCQl7IHIgJiB7IG0gIT0gayB9IH0ud2hpbGVUcnVlIHsKCQkJCWxldCBjID0gbjsKCQkJCXsgYVtjXSA9IGsgfCB7IGFbY10gPiBiW2NdIH0gfS53aGlsZVRydWUgewoJCQkJCWMgOj0gYyAtIDEKCQkJCX07CgkJCQkoYyA9IDEpLmlmIHsKCQkJCQlyIDo9IGZhbHNlCgkJCQl9IHsKCQkJCQlhW2NdIDo9IGFbY10gKyAxOwoJCQkJCShjICsgMSkudG9EbyhuKSB7IDppIHwKCQkJCQkJYVtpXSA6PSAxOwoJCQkJCQliW2ldIDo9IG1heChhW2kgLSAxXSwgYltpIC0gMV0pCgkJCQkJfTsKCQkJCQltIDo9IG1heChhW25dLCBiW25dKQoJCQkJfQoJCQl9OwoJCQltLmlmTm90TmlsIHsKCQkJCWYoYSkKCQkJfQoJCX07CgkJbmlsCgl9",
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _n, _k, _f_1",
    ); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    let _m = -1n;
    _downToDo_3(
      _hyphenMinus_2(_n, 1n),
      _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _plusSign_2(_plusSign_2(_hyphenMinus_2(_k, _n), _i), 1n);
        _putInPlace_3(_a, _plusSign_2(_i, 1n), _x);
        return _putInPlace_3(_b, _plusSign_2(_i, 1n), _hyphenMinus_2(_x, 1n));
      }, ["i"]),
    );
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = null;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _r,
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_m, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _equalsSign_2(_at_2(_a, _c), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _hyphenMinus_2(_c, 1n);
              }, []),
            );
            return _if_3(
              _equalsSign_2(_c, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _r = false;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
                _toDo_3(
                  _plusSign_2(_c, 1n),
                  _n,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    _putInPlace_3(_a, _i, 1n);
                    return _putInPlace_3(
                      _b,
                      _i,
                      _max_2(
                        _at_2(_a, _hyphenMinus_2(_i, 1n)),
                        _at_2(_b, _hyphenMinus_2(_i, 1n)),
                      ),
                    );
                  }, ["i"]),
                );
                return _m = _max_2(_at_2(_a, _n), _at_2(_b, _n));
              }, []),
            );
          }, []),
        );
        return _ifNotNil_2(
          _m,
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "f/1"]),
], [
  ["secondOrderEulerianTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmKS50cmlhbmd1bGFyQXJyYXkoCgkJCWV1bGVyaWFuTnVtYmVyU2Vjb25kT3JkZXIvMgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(_to_2(1n, _self), _eulerianNumberSecondOrder_2);
  }, ["self"]),
], [
  ["setPartitions"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJcmVzdHJpY3RlZEdyb3d0aFN0cmluZ3MobiwgaykuY29sbGVjdChzZXRQYXJ0aXRpb24vMSkKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_2(_n, _k), _setPartition_1);
  }, ["n", "k"]),
], [
  ["setPartitions"],
  ["n"],
  "eyA6biB8CgkJcmVzdHJpY3RlZEdyb3d0aFN0cmluZ3MobikuY29sbGVjdChzZXRQYXJ0aXRpb24vMSkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_1(_n), _setPartition_1);
  }, ["n"]),
], [
  ["setPartitionsDo"],
  ["n", "k", "f/1"],
  "eyA6biA6ayA6Zi8xIHwKCQlyZXN0cmljdGVkR3Jvd3RoU3RyaW5nc0RvKG4sIGspIHsgOnggfAoJCQlmKHguc2V0UGFydGl0aW9uKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _n, _k, _f_1",
    ); /* Statements */
    return _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "k", "f/1"]),
], [
  ["setPartitionsDo"],
  ["n", "f/1"],
  "eyA6biA6Zi8xIHwKCQlyZXN0cmljdGVkR3Jvd3RoU3RyaW5nc0RvKG4pIHsgOnggfAoJCQlmKHguc2V0UGFydGl0aW9uKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _n, _f_1"); /* Statements */
    return _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "f/1"]),
], [
  ["stirlingS1"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPSAwTCkuaWYgewoJCQkobiA8IDFMKS5ib29sZQoJCX0gewoJCQkoayA+IG4pLmlmIHsKCQkJCTBMCgkJCX0gewoJCQkJc3RpcmxpbmdTMShuIC0gMUwsIGsgLSAxTCkgLSAoKG4gLSAxTCkgKiBzdGlybGluZ1MxKG4gLSAxTCwgaykpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _stirlingS1_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
              _asterisk_2(
                _hyphenMinus_2(_n, 1n),
                _stirlingS1_2(_hyphenMinus_2(_n, 1n), _k),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
], [
  ["stirlingS2"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKAoJCQkoMUwgLyBrLmZhY3RvcmlhbCkgKiAwTC50byhrKS5zdW0geyA6aSB8CgkJCQkoLTFMIF4gKGsgLSBpKSkgKiBiaW5vbWlhbChrLCBpKSAqIChpIF4gbikKCQkJfQoJCSkucm91bmQKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _factorial_1(_k)),
        _sum_2(
          _to_2(0n, _k),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _asterisk_2(
              _asterisk_2(
                _circumflexAccent_2(-1n, _hyphenMinus_2(_k, _i)),
                _binomial_2(_k, _i),
              ),
              _circumflexAccent_2(_i, _n),
            );
          }, ["i"]),
        ),
      ),
    );
  }, ["n", "k"]),
], [
  ["wedderburnEtheringtonNumbers"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEvMSA9IHsgOm4gfAoJCQlsZXQgZiA9IHsgOmsgfAoJCQkJYShrKSAqIGEobiAtIGspCgkJCX07CgkJCVsKCQkJCXsgbiA8IDJMIH0gLT4gewoJCQkJCW4KCQkJCX0sCgkJCQl7IG4uaXNPZGQgfSAtPiB7CgkJCQkJMUwudG8oKG4gLSAxTCkgLy8gMikuc3VtKGYvMSkKCQkJCX0sCgkJCQl7IG4uaXNFdmVuIH0gLT4gewoJCQkJCTFMLnRvKChuIC8vIDJMKSAtIDFMKS5zdW0oZi8xKQoJCQkJCSsKCQkJCQkoYShuIC8vIDJMKSAqICgxTCArIGEobiAvLyAyTCkpIC8vIDJMKQoJCQkJfQoJCQldLndoaWNoCgkJfS5tZW1vaXplKHRydWUpOwoJCTBMLnRvKHNlbGYgLSAxTCkuY29sbGVjdChhLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _f_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(_a_1(_k), _a_1(_hyphenMinus_2(_n, _k)));
        }, ["k"]);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_n, 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(1n, _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                _f_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isEven_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _sum_2(
                  _to_2(1n, _hyphenMinus_2(_solidusSolidus_2(_n, 2n), 1n)),
                  _f_1,
                ),
                _solidusSolidus_2(
                  _asterisk_2(
                    _a_1(_solidusSolidus_2(_n, 2n)),
                    _plusSign_2(1n, _a_1(_solidusSolidus_2(_n, 2n))),
                  ),
                  2n,
                ),
              );
            }, []),
          ),
        ]);
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _collect_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _a_1);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Combinatorics", [[
  ["uncheckedNecklaces"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJLyogaHR0cHM6Ly93d3cuamFzb25kYXZpZXMuY29tL25lY2tsYWNlcy9uZWNrbGFjZXMuanMgKi8KCQk8cHJpbWl0aXZlOgoJCWZ1bmN0aW9uIGZrbShuLCBrKSB7CgkJCWxldCBuZWNrbGFjZXMgPSBbXTsKCQkJbGV0IGEgPSBbXTsKCQkJbGV0IGkgPSAtMTsKCQkJbGV0IGogPSBudWxsOwoJCQl3aGlsZSAoKytpIDwgbikgewoJCQkJYVtpXSA9IDA7CgkJCX0KCQkJbmVja2xhY2VzLnB1c2goYS5zbGljZSgpKTsKCQkJd2hpbGUgKDEpIHsKCQkJCWkgPSBuOwoJCQkJd2hpbGUgKC0taSA+PSAwKSB7CgkJCQkJaWYgKGFbaV0gPCBrIC0gMSkgewoJCQkJCQlicmVhazsKCQkJCQl9CgkJCQl9CgkJCQlpZiAoaSA8IDApIHsKCQkJCQlicmVhazsKCQkJCX0KCQkJCWFbaiA9IGkrK10rKzsKCQkJCXdoaWxlICgrK2ogPCBuKSB7CgkJCQkJYVtqXSA9IGFbaiAlIGldOwoJCQkJfQoJCQkJaWYgKG4gJSBpID09PSAwKSB7CgkJCQkJbmVja2xhY2VzLnB1c2goYS5zbGljZSgpKTsKCQkJCX0KCQkJfQoJCQlyZXR1cm4gbmVja2xhY2VzOwoJCX07CgkJcmV0dXJuIGZrbShfbiwgX2spCgkJPgoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Primitive */
    function fkm(n, k) {
      let necklaces = [];
      let a = [];
      let i = -1;
      let j = null;
      while (++i < n) {
        a[i] = 0;
      }
      necklaces.push(a.slice());
      while (1) {
        i = n;
        while (--i >= 0) {
          if (a[i] < k - 1) {
            break;
          }
        }
        if (i < 0) {
          break;
        }
        a[j = i++]++;
        while (++j < n) {
          a[j] = a[j % i];
        }
        if (n % i === 0) {
          necklaces.push(a.slice());
        }
      }
      return necklaces;
    }
    return fkm(_n, _k);
  }, ["n", "k"]),
]]);
_declareMethodList_3(["@Number"], "Combinatorics", [[
  ["doubleFactorial", "exclamationMarkExclamationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQlJbnRlZ2VyKHNlbGYpLmludGVnZXJEb3VibGVGYWN0b3JpYWwKCQl9IHsKCQkJc2VsZi5nZW5lcmFsaXNlZERvdWJsZUZhY3RvcmlhbAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerDoubleFactorial_1(_Integer_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _generalisedDoubleFactorial_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["factorialPower"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoc2VsZiAtIDAudG8oYW5JbnRlZ2VyIC0gMSkpLnByb2R1Y3QKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _product_1(
      _hyphenMinus_2(_self, _to_2(0n, _hyphenMinus_2(_anInteger, 1n))),
    );
  }, ["self", "anInteger"]),
], [
  ["lowerChristoffelWord"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJbGV0IHggPSAxOwoJCWxldCB5ID0gMDsKCQlsZXQgYW5zd2VyID0gWzBdOwoJCTEudG9EbyhtIC0gMSkgeyA6biB8CgkJCSgoeSArIDEpIDw9IChzZWxmICogeCkpLmlmIHsKCQkJCWFuc3dlci5hZGQhKDEpOwoJCQkJeSA6PSB5ICsgMQoJCQl9IHsKCQkJCWFuc3dlci5hZGQhKDApOwoJCQkJeCA6PSB4ICsgMQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _x = 1n;
    let _y = 0n;
    let _answer = [0n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(
            _plusSign_2(_y, 1n),
            _asterisk_2(_self, _x),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, 1n);
            return _y = _plusSign_2(_y, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, 0n);
            return _x = _plusSign_2(_x, 1n);
          }, []),
        );
      }, ["n"]),
    );
    return _answer;
  }, ["self", "m"]),
], [
  ["stirlingsApproximation"],
  ["n"],
  "eyA6biB8CgkJKDIucGkgKiBuKS5zcXJ0ICogKChuIC8gMS5lKSBeIG4pCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(
      _sqrt_1(_asterisk_2(_pi_1(2n), _n)),
      _circumflexAccent_2(_solidus_2(_n, _e_1(1n)), _n),
    );
  }, ["n"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Complex"], "Combinatorics", [[
  ["generalisedDoubleFactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmICsgMjsKCQlsZXQgYSA9IG4ucGkuY29zOwoJCWxldCBiID0gMiBeICgwLjI1ICogKC0zICsgKDIgKiBuKSAtIGEpKTsKCQlsZXQgYyA9IDEucGkgXiAoMC4yNSAqICgtMSArIGEpKTsKCQliICogYyAqIChuICogMC41KS5nYW1tYQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _plusSign_2(_self, 2n);
    let _a = _cos_1(_pi_1(_n));
    let _b = _circumflexAccent_2(
      2n,
      _asterisk_2(
        0.25,
        _hyphenMinus_2(_plusSign_2(-3n, _asterisk_2(2n, _n)), _a),
      ),
    );
    let _c = _circumflexAccent_2(
      _pi_1(1n),
      _asterisk_2(0.25, _plusSign_2(-1n, _a)),
    );
    return _asterisk_2(_asterisk_2(_b, _c), _gamma_1(_asterisk_2(_n, 0.5)));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Combinatorics", [[
  ["factorial", "exclamationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPj0gMEwpLmlmIHsKCQkJc2VsZi5pbnRlZ2VyRmFjdG9yaWFsCgkJfSB7CgkJCUluZmluaXR5CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerFactorial_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Combinatorics", [[
  ["canonicalSetPartition"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNvcnQvMSkuc29ydE9uIShmaXJzdC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_collect_2(_self, _sort_1), _first_1);
  }, ["self"]),
], [
  ["isIntegerPartition"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5zdW0gPSBuICYgewoJCQlzZWxmLmFsbFNhdGlzZnkoaXNQb3NpdGl2ZUludGVnZXIvMSkgJiB7CgkJCQlzZWxmLmlzU29ydGVkQnkoaXNHcmVhdGVyT3JFcXVhbC8yKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sum_1(_self), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_self, _isPositiveInteger_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _isSortedBy_2(_self, _isGreaterOrEqual_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "n"]),
], [
  ["isLukasiewiczWord"],
  ["y", "least"],
  "eyA6eSA6bGVhc3QgfAoJCWxldCBuID0geS5zaXplOwoJCWxldCB3ID0gbGVhc3QuY2FzZU9mKAoJCQlbCgkJCQktMSAtPiB7IHkgfSwKCQkJCTAgLT4geyB5IC0gMSB9CgkJCV0KCQkpOwoJCTEudG8obiAtIDEpLmFsbFNhdGlzZnkgeyA6aSB8CgkJCTEudG8oaSkuc3VtIHsgOmogfAoJCQkJeVtqXQoJCQl9LmlzTm9uTmVnYXRpdmUKCQl9ICYgeyB3LnN1bS5pc1plcm8gfQoJfQ==",
  sl.annotateFunction(function (_y, _least) {
    /* Statements */
    let _n = _size_1(_y);
    let _w = _caseOf_2(_least, [
      _hyphenMinusGreaterThanSign_2(
        -1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _y;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_y, 1n);
        }, []),
      ),
    ]);
    return _ampersand_2(
      _allSatisfy_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isNonNegative_1(
            _sum_2(
              _to_2(1n, _i),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _at_2(_y, _j);
              }, ["j"]),
            ),
          );
        }, ["i"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _isZero_1(_sum_1(_w));
      }, []),
    );
  }, ["y", "least"]),
], [
  ["isLukasiewiczWord"],
  ["y"],
  "eyA6eSB8CgkJaXNMdWthc2lld2ljeldvcmQoeSwgMCkKCX0=",
  sl.annotateFunction(function (_y) {
    /* Statements */
    return _isLukasiewiczWord_2(_y, 0n);
  }, ["y"]),
], [
  ["isMotzkinWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udWIuc29ydCA9IFswIDEgMl0gJiB7CgkJCXNlbGYuaXNMdWthc2lld2ljeldvcmQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sort_1(_nub_1(_self)), [0n, 1n, 2n]),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLukasiewiczWord_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isRestrictedGrowthString"],
  ["a", "one"],
  "eyA6YSA6b25lIHwKCQlsZXQgbiA9IGEuc2l6ZTsKCQlhWzFdID0gb25lICYgewoJCQkxLnRvKG4gLSAxKS5hbGxTYXRpc2Z5IHsgOmkgfAoJCQkJYVtpICsgMV0gPD0gKDEgKyBMaXN0VmlldyhhLCAxLCBpLCAxKS5tYXgpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _one) {
    /* Statements */
    let _n = _size_1(_a);
    return _ampersand_2(
      _equalsSign_2(_at_2(_a, 1n), _one),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _at_2(_a, _plusSign_2(_i, 1n)),
              _plusSign_2(1n, _max_1(_ListView_4(_a, 1n, _i, 1n))),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["a", "one"]),
], [
  ["isRestrictedGrowthString"],
  ["a"],
  "eyA6YSB8CgkJYS5pc1Jlc3RyaWN0ZWRHcm93dGhTdHJpbmcoMSkKCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return _isRestrictedGrowthString_2(_a, 1n);
  }, ["a"]),
], [
  ["isTableau"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpemUvMSkuaXNTb3J0ZWRCeShpc0dyZWF0ZXJPckVxdWFsLzIpICYgewoJCQlzZWxmLmNhdGVuYXRlLmlzUGVybXV0YXRpb25MaXN0ICYgewoJCQkJc2VsZi5hbGxTYXRpc2Z5KGlzU29ydGVkLzEpICYgewoJCQkJCXNlbGYudHJhbnNwb3NlVGFibGVhdS5hbGxTYXRpc2Z5KGlzU29ydGVkLzEpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSortedBy_2(_collect_2(_self, _size_1), _isGreaterOrEqual_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPermutationList_1(_catenate_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _allSatisfy_2(_self, _isSorted_1),
              sl.annotateFunction(function () {
                /* Statements */
                return _allSatisfy_2(_transposeTableau_1(_self), _isSorted_1);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["setPartition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHsgW10gfSAhIHNlbGYuc2l6ZTsKCQlzZWxmLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJYW5zd2VyLmF0KGVhY2gpLmFkZCEoaW5kZXgpCgkJfTsKCQlhbnN3ZXIucmVqZWN0KGlzRW1wdHkvMSkuY2Fub25pY2FsU2V0UGFydGl0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      _size_1(_self),
    );
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _addInPlace_2(_at_2(_answer, _each), _index);
      }, ["each", "index"]),
    );
    return _canonicalSetPartition_1(_reject_2(_answer, _isEmpty_1));
  }, ["self"]),
], [
  ["transposeTableau"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmNvbGxlY3Qoc2l6ZS8xKS5tYXg7CgkJMS50b0FzQ29sbGVjdChuLCBzZWxmLmZpcnN0KSB7IDppbmRleCB8CgkJCXNlbGYuY29sbGVjdCB7IDpyb3cgfAoJCQkJcm93LmF0T3JOaWwoaW5kZXgpCgkJCX0uZGVsZXRlTWlzc2luZwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _max_1(_collect_2(_self, _size_1));
    return _toAsCollect_4(
      1n,
      _n,
      _first_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _deleteMissing_1(
          _collect_2(
            _self,
            sl.annotateFunction(function (_row) {
              /* Statements */
              return _atOrNil_2(_row, _index);
            }, ["row"]),
          ),
        );
      }, ["index"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Sequence"], "Combinatorics", [[
  ["combinations"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuY29tYmluYXRpb25zQXRBVGltZURvKG0pIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _answer = [];
    _combinationsAtATimeDo_3(
      _self,
      _m,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "m"]),
], [
  ["combinationsAtATimeDo"],
  ["self", "kk", "aFunction/1"],
  "eyA6c2VsZiA6a2sgOmFGdW5jdGlvbi8xIHwKCQlsZXQgYUNvbGxlY3Rpb24gPSBMaXN0KGtrLCBuaWwpOwoJCXNlbGYuY29tYmluYXRpb25zQXRJbkFmdGVyRG8oMSwgYUNvbGxlY3Rpb24sIDAsIGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _kk, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _kk, _aFunction_1",
    ); /* Statements */
    let _aCollection = _List_2(_kk, null);
    return _combinationsAtInAfterDo_5(
      _self,
      1n,
      _aCollection,
      0n,
      _aFunction_1,
    );
  }, ["self", "kk", "aFunction/1"]),
], [
  ["combinationsAtInAfterDo"],
  ["self", "j", "aCollection", "n", "aFunction/1"],
  "eyA6c2VsZiA6aiA6YUNvbGxlY3Rpb24gOm4gOmFGdW5jdGlvbi8xIHwKCQkobiArIDEpLnRvRG8oc2VsZi5zaXplKSB7IDppbmRleCB8CgkJCWFDb2xsZWN0aW9uW2pdIDo9IHNlbGZbaW5kZXhdOwoJCQkoaiA9IGFDb2xsZWN0aW9uLnNpemUpLmlmIHsKCQkJCWFGdW5jdGlvbihhQ29sbGVjdGlvbikKCQkJfSB7CgkJCQlzZWxmLmNvbWJpbmF0aW9uc0F0SW5BZnRlckRvKGogKyAxLCBhQ29sbGVjdGlvbiwgaW5kZXgsIGFGdW5jdGlvbi8xKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _j, _aCollection, _n, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _j, _aCollection, _n, _aFunction_1",
    ); /* Statements */
    return _toDo_3(
      _plusSign_2(_n, 1n),
      _size_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        _putInPlace_3(_aCollection, _j, _at_2(_self, _index));
        return _if_3(
          _equalsSign_2(_j, _size_1(_aCollection)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_aCollection);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _combinationsAtInAfterDo_5(
              _self,
              _plusSign_2(_j, 1n),
              _aCollection,
              _index,
              _aFunction_1,
            );
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "j", "aCollection", "n", "aFunction/1"]),
], [
  ["deBruijnSequence"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmx5bmRvbldvcmRzKGFuSW50ZWdlcikuc2VsZWN0IHsgOmVhY2ggfAoJCQlhbkludGVnZXIuZGl2aXNpYmxlKGVhY2guc2l6ZSkKCQl9LmNhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _catenate_1(
      _select_2(
        _lyndonWords_2(_self, _anInteger),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _divisible_2(_anInteger, _size_1(_each));
        }, ["each"]),
      ),
    );
  }, ["self", "anInteger"]),
], [
  ["isDeBruijnSequence"],
  ["x", "k", "n"],
  "eyA6eCA6ayA6biB8CgkJbGV0IGEgPSB4Lm51Yi5zb3J0OwoJCShhLnNpemUgPSBrKSAmIHsKCQkJeC5zaXplID0gKGsgXiBuKSAmIHsKCQkJCWxldCBiID0gYS50dXBsZXMobik7CgkJCQlsZXQgYyA9IHggKysgeC5maXJzdChuIC0gMSk7CgkJCQliLmFsbFNhdGlzZnkgeyA6ZCB8CgkJCQkJYy5pbmNsdWRlc1N1YnN0cmluZyhkKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _k, _n) {
    /* Statements */
    let _a = _sort_1(_nub_1(_x));
    return _ampersand_2(
      _equalsSign_2(_size_1(_a), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_x), _circumflexAccent_2(_k, _n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _b = _tuples_2(_a, _n);
            let _c = _plusSignPlusSign_2(
              _x,
              _first_2(_x, _hyphenMinus_2(_n, 1n)),
            );
            return _allSatisfy_2(
              _b,
              sl.annotateFunction(function (_d) {
                /* Statements */
                return _includesSubstring_2(_c, _d);
              }, ["d"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "k", "n"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Combinatorics", [[
  ["deBruijnSequenceCount"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJKGsuZmFjdG9yaWFsIF4gKGsgXiAobiAtIDFMKSkpIC8vIChrIF4gbikKCX0=",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _circumflexAccent_2(
        _factorial_1(_k),
        _circumflexAccent_2(_k, _hyphenMinus_2(_n, 1n)),
      ),
      _circumflexAccent_2(_k, _n),
    );
  }, ["k", "n"]),
]]);
_declareMethodList_3(["List"], "Combinatorics", [[
  ["bockerLiptakAlgorithm"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJbGV0IG4gPSBMaXN0KGFbMV0sIEluZmluaXR5KTsKCQlsZXQgdCA9IFtdOwoJCW5bMV0gOj0gMDsKCQl0LmFkZCEobi5jb3B5KTsKCQkyLnRvRG8oaykgeyA6aSB8CgkJCWxldCBkID0gZ2NkKGFbMV0sIGFbaV0pOwoJCQkxLnRvRG8oZCkgeyA6ciB8CgkJCQlsZXQgcSA9IFtyLCByICsgZCAuLiByICsgKGFbMV0gLSBkKV07CgkJCQlsZXQgbSA9IG1pbihuLmF0QWxsKHEpKTsKCQkJCShtIDwgSW5maW5pdHkpLmlmVHJ1ZSB7CgkJCQkJKGFbMV0gLy8gZCkudGltZXNSZXBlYXQgewoJCQkJCQltIDo9IG0gKyBhW2ldOwoJCQkJCQlsZXQgcCA9IG0gJSBhWzFdOwoJCQkJCQltIDo9IG1pbihtLCBuW3AgKyAxXSk7CgkJCQkJCW5bcCArIDFdIDo9IG0KCQkJCQl9CgkJCQl9CgkJCX07CgkJCXQuYWRkIShuLmNvcHkpCgkJfTsKCQl0Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    let _n = _List_2(_at_2(_a, 1n), Infinity);
    let _t = [];
    _putInPlace_3(_n, 1n, 0n);
    _addInPlace_2(_t, _copy_1(_n));
    _toDo_3(
      2n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _d = _gcd_2(_at_2(_a, 1n), _at_2(_a, _i));
        _toDo_3(
          1n,
          _d,
          sl.annotateFunction(function (_r) {
            /* Statements */
            let _q = _listThenTo_3(
              _r,
              _plusSign_2(_r, _d),
              _plusSign_2(_r, _hyphenMinus_2(_at_2(_a, 1n), _d)),
            );
            let _m = _min_1(_atAll_2(_n, _q));
            return _ifTrue_2(
              _lessThanSign_2(_m, Infinity),
              sl.annotateFunction(function () {
                /* Statements */
                return _timesRepeat_2(
                  _solidusSolidus_2(_at_2(_a, 1n), _d),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _m = _plusSign_2(_m, _at_2(_a, _i));
                    let _p = _percentSign_2(_m, _at_2(_a, 1n));
                    _m = _min_2(_m, _at_2(_n, _plusSign_2(_p, 1n)));
                    return _putInPlace_3(_n, _plusSign_2(_p, 1n), _m);
                  }, []),
                );
              }, []),
            );
          }, ["r"]),
        );
        return _addInPlace_2(_t, _copy_1(_n));
      }, ["i"]),
    );
    return _t;
  }, ["a"]),
], [
  ["frobeniusNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygxKS5pZiB7CgkJCS0xCgkJfSB7CgkJCShzZWxmLmdjZCAhPSAxKS5pZiB7CgkJCQlJbmZpbml0eQoJCQl9IHsKCQkJCWxldCByID0gc2VsZi5zb3J0LmJvY2tlckxpcHRha0FsZ29yaXRobS5sYXN0OwoJCQkJci5tYXggLSBzZWxmLm1pbgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _exclamationMarkEqualsSign_2(_gcd_1(_self), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return Infinity;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _last_1(_bockerLiptakAlgorithm_1(_sort_1(_self)));
            return _hyphenMinus_2(_max_1(_r), _min_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["frobeniusSolve"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IGVydCA9IGEuYm9ja2VyTGlwdGFrQWxnb3JpdGhtOwoJCWxldCBjID0gTGlzdChhLnNpemUsIDApOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgZiA9IHsgOm0gOmkgfAoJCQkoaSA9IDEpLmlmIHsKCQkJCWNbMV0gOj0gbSAvLyBhWzFdOwoJCQkJYW5zd2VyLmFkZCEoYy5jb3B5KQoJCQl9IHsKCQkJCWxldCBsYyA9IGxjbShhWzFdLCBhW2ldKTsKCQkJCWxldCBsID0gbGMgLy8gYVtpXTsKCQkJCTAudG9EbyhsIC0gMSkgeyA6aiB8CgkJCQkJbGV0IG1tID0gbSAtIChqICogYVtpXSk7CgkJCQkJbGV0IHIgPSBtbSAlIGFbMV07CgkJCQkJbGV0IGxiID0gZXJ0W2kgLSAxXVtyICsgMV07CgkJCQkJY1tpXSA6PSBqOwoJCQkJCShsYiAhPSBJbmZpbml0eSkuaWZUcnVlIHsKCQkJCQkJewoJCQkJCQkJbW0gPj0gbGIKCQkJCQkJfS53aGlsZVRydWUgewoJCQkJCQkJZihtbSwgaSAtIDEpOwoJCQkJCQkJbW0gOj0gbW0gLSBsYzsKCQkJCQkJCWNbaV0gOj0gY1tpXSArIGwKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJZihiLCBhLnNpemUpOwoJCWFuc3dlci5zb3J0QnkhKHByZWNlZGVzLzIpCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _ert = _bockerLiptakAlgorithm_1(_a);
    let _c = _List_2(_size_1(_a), 0n);
    let _answer = [];
    let _f_2 = sl.annotateFunction(function (_m, _i) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_i, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          _putInPlace_3(_c, 1n, _solidusSolidus_2(_m, _at_2(_a, 1n)));
          return _addInPlace_2(_answer, _copy_1(_c));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _lc = _lcm_2(_at_2(_a, 1n), _at_2(_a, _i));
          let _l = _solidusSolidus_2(_lc, _at_2(_a, _i));
          return _toDo_3(
            0n,
            _hyphenMinus_2(_l, 1n),
            sl.annotateFunction(function (_j) {
              /* Statements */
              let _mm = _hyphenMinus_2(_m, _asterisk_2(_j, _at_2(_a, _i)));
              let _r = _percentSign_2(_mm, _at_2(_a, 1n));
              let _lb = _at_2(
                _at_2(_ert, _hyphenMinus_2(_i, 1n)),
                _plusSign_2(_r, 1n),
              );
              _putInPlace_3(_c, _i, _j);
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_lb, Infinity),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _whileTrue_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _greaterThanSignEqualsSign_2(_mm, _lb);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _f_2(_mm, _hyphenMinus_2(_i, 1n));
                      _mm = _hyphenMinus_2(_mm, _lc);
                      return _putInPlace_3(
                        _c,
                        _i,
                        _plusSign_2(_at_2(_c, _i), _l),
                      );
                    }, []),
                  );
                }, []),
              );
            }, ["j"]),
          );
        }, []),
      );
    }, ["m", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    _f_2(_b, _size_1(_a));
    return _sortByInPlace_2(_answer, _precedes_2);
  }, ["a", "b"]),
], [
  ["isLatticeWord"],
  ["self", "alphabet"],
  "eyA6c2VsZiA6YWxwaGFiZXQgfAoJCWxldCBsZXR0ZXJzID0gYWxwaGFiZXQuYWxsQnV0TGFzdDsKCQlzZWxmLnByZWZpeGVzLmFsbFNhdGlzZnkgeyA6d29yZCB8CgkJCWxldCBhID0gTXVsdGlzZXQod29yZCwgPT0pOwoJCQlsZXR0ZXJzLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQlsZXQgYiA9IGEub2NjdXJyZW5jZXNPZihpKTsKCQkJCWxldCBjID0gYS5vY2N1cnJlbmNlc09mKGkgKyAxKTsKCQkJCWIgPj0gYwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _alphabet) {
    /* Statements */
    let _letters = _allButLast_1(_alphabet);
    return _allSatisfy_2(
      _prefixes_1(_self),
      sl.annotateFunction(function (_word) {
        /* Statements */
        let _a = _Multiset_2(_word, _equalsSignEqualsSign_2);
        return _allSatisfy_2(
          _letters,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _b = _occurrencesOf_2(_a, _i);
            let _c = _occurrencesOf_2(_a, _plusSign_2(_i, 1n));
            return _greaterThanSignEqualsSign_2(_b, _c);
          }, ["i"]),
        );
      }, ["word"]),
    );
  }, ["self", "alphabet"]),
], [
  ["isLatticeWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhYmV0ID0gc2VsZi5udWIuc29ydDsKCQlzZWxmLmlzTGF0dGljZVdvcmQoYWxwaGFiZXQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alphabet = _sort_1(_nub_1(_self));
    return _isLatticeWord_2(_self, _alphabet);
  }, ["self"]),
], [
  ["isYamanouchiWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXZlcnNlLmlzTGF0dGljZVdvcmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isLatticeWord_1(_reverse_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Combinatorics", [[
  ["deBruijnSequence"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNoYXJhY3RlcnMuZGVCcnVpam5TZXF1ZW5jZShhbkludGVnZXIpLnN0cmluZ0NhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _stringCatenate_1(
      _deBruijnSequence_2(_characters_1(_self), _anInteger),
    );
  }, ["self", "anInteger"]),
]]);
_declareMethodList_3(["Fraction"], "Combinatorics", [[
  ["lowerChristoffelWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtuLCBkXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJc2VsZi5sb3dlckNocmlzdG9mZmVsV29yZChuICsgZCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar2, 1n);
    let _d = _at_2(__SplVar2, 2n);
    return _lowerChristoffelWord_2(_self, _plusSign_2(_n, _d));
  }, ["self"]),
], [
  ["upperChristoffelWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtuLCBkXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJc2VsZi5sb3dlckNocmlzdG9mZmVsV29yZChuICsgZCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar3, 1n);
    let _d = _at_2(__SplVar3, 2n);
    return _lowerChristoffelWord_2(_self, _plusSign_2(_n, _d));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Combinatorics", [[
  ["duvalsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGZhY3RvcmlzYXRpb24gPSBbXTsKCQlsZXQgaSA9IDE7CgkJeyBpIDw9IG4gfS53aGlsZVRydWUgewoJCQlsZXQgaiA9IGkgKyAxOwoJCQlsZXQgayA9IGk7CgkJCXsgaiA8PSBuICYgeyBzZWxmW2tdLnByZWNlZGVzT3JFcXVhbChzZWxmW2pdKSB9IH0ud2hpbGVUcnVlIHsKCQkJCXNlbGZba10ucHJlY2VkZXMoc2VsZltqXSkuaWYgewoJCQkJCWsgOj0gaQoJCQkJfSB7CgkJCQkJayA6PSBrICsgMQoJCQkJfTsKCQkJCWogOj0gaiArIDEKCQkJfTsKCQkJeyBpIDw9IGsgfS53aGlsZVRydWUgewoJCQkJZmFjdG9yaXNhdGlvbi5hZGQhKAoJCQkJCXNlbGYuY29weUZyb21UbyhpLCBpICsgaiAtIGsgLSAxKQoJCQkJKTsKCQkJCWkgOj0gaSArIGogLSBrCgkJCX0KCQl9OwoJCWZhY3RvcmlzYXRpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _factorisation = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _plusSign_2(_i, 1n);
        let _k = _i;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _lessThanSignEqualsSign_2(_j, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _precedesOrEqual_2(_at_2(_self, _k), _at_2(_self, _j));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _precedes_2(_at_2(_self, _k), _at_2(_self, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _i;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _plusSign_2(_k, 1n);
              }, []),
            );
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(
              _factorisation,
              _copyFromTo_3(
                _self,
                _i,
                _hyphenMinus_2(_hyphenMinus_2(_plusSign_2(_i, _j), _k), 1n),
              ),
            );
            return _i = _hyphenMinus_2(_plusSign_2(_i, _j), _k);
          }, []),
        );
      }, []),
    );
    return _factorisation;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Combinatorics", [[
  ["duvalsAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmR1dmFsc0FsZ29yaXRobS5jb2xsZWN0KHN0cmluZ0pvaW4vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_duvalsAlgorithm_1(_characters_1(_self)), _stringJoin_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Combinatorics", [[
  ["stirlingS2"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzdGlybGluZ1MyKGVhY2gsIG0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _collect_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _stirlingS2_2(_each, _m);
      }, ["each"]),
    );
  }, ["n", "m"]),
]]);
