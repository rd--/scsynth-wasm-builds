_declareMethodList_3(["Integer"], "IntegerPartition", [[
  ["integerPartitionUnrank"],
  ["n", "method"],
  "eyA6biA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknSGVpbnpBc2NlbmRpbmcnIC0+IHsKCQkJCQluLmludGVnZXJQYXJ0aXRpb25VbnJhbmtIZWluekFzY2VuZGluZwoJCQkJfSwKCQkJCSdIZWlueicgLT4gewoJCQkJCW4uaW50ZWdlclBhcnRpdGlvblVucmFua0hlaW56QXNjZW5kaW5nLnJldmVyc2UKCQkJCX0sCgkJCQknS2FydHR1bmVuQXNjZW5kaW5nJyAtPiB7CgkJCQkJbi5pbnRlZ2VyUGFydGl0aW9uVW5yYW5rS2FydHR1bmVuQXNjZW5kaW5nCgkJCQl9LAoJCQkJJ0thcnR0dW5lbicgLT4gewoJCQkJCW4uaW50ZWdlclBhcnRpdGlvblVucmFua0thcnR0dW5lbkFzY2VuZGluZy5yZXZlcnNlCgkJCQl9CgkJCV0KCQkpCgl9",
  function (_n, _method) {
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2("HeinzAscending", function () {
        return _integerPartitionUnrankHeinzAscending_1(_n);
      }),
      _hyphenMinusGreaterThanSign_2("Heinz", function () {
        return _reverse_1(_integerPartitionUnrankHeinzAscending_1(_n));
      }),
      _hyphenMinusGreaterThanSign_2("KarttunenAscending", function () {
        return _integerPartitionUnrankKarttunenAscending_1(_n);
      }),
      _hyphenMinusGreaterThanSign_2("Karttunen", function () {
        return _reverse_1(_integerPartitionUnrankKarttunenAscending_1(_n));
      }),
    ]);
  },
], [
  ["integerPartitionUnrankHeinzAscending"],
  ["n"],
  "eyA6biB8CgkJbi5wcmltZUZhY3RvcnMucHJpbWVQaQoJfQ==",
  function (_n) {
    return _primePi_1(_primeFactors_1(_n));
  },
], [
  ["integerPartitionUnrankKarttunenAscending"],
  ["n"],
  "eyA6biB8CgkJbGV0IHAgPSBbXTsKCQlsZXQgYiA9IG4gJSAyTDsKCQlsZXQgaSA9IDFMOwoJCXsKCQkJbiAhPSAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJbiA6PSBuID4+IDFMOwoJCQkoKG4gJSAyTCkgPSBiKS5pZiB7CgkJCQlpIDo9IGkgKyAxTAoJCQl9IHsKCQkJCWIgOj0gbiAlIDJMOwoJCQkJcC5hZGQhKGkpCgkJCX0KCQl9OwoJCXAKCX0=",
  function (_n) {
    let _p = [];
    let _b = _percentSign_2(_n, 2n);
    let _i = 1n;
    _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(_n, 0n);
    }, function () {
      _n = _greaterThanSignGreaterThanSign_2(_n, 1n);
      return _if_3(_equalsSign_2(_percentSign_2(_n, 2n), _b), function () {
        return _i = _plusSign_2(_i, 1n);
      }, function () {
        _b = _percentSign_2(_n, 2n);
        return _addInPlace_2(_p, _i);
      });
    });
    return _p;
  },
], [
  ["integerPartitions"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQlbW11dCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJbi5pbnRlZ2VyUGFydGl0aW9uc0Rlc2NlbmRpbmdEbyB7IDplYWNoIHwKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_n) {
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return [[]];
    }, function () {
      let _answer = [];
      _integerPartitionsDescendingDo_2(_n, function (_each) {
        return _addInPlace_2(_answer, _each);
      });
      return _answer;
    });
  },
], [
  ["integerPartitions"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5jb2xsZWN0IHsgOmVhY2ggfAoJCQluLmludGVnZXJQYXJ0aXRpb25zRXhhY3RseShlYWNoKQoJCX0uKysKCX0=",
  function (_n, _k) {
    return _plusSignPlusSign_1(_collect_2(_k, function (_each) {
      return _integerPartitionsExactly_2(_n, _each);
    }));
  },
], [
  ["integerPartitionsAscending"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuaW50ZWdlclBhcnRpdGlvbnNBc2NlbmRpbmdEbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = [];
    _integerPartitionsAscendingDo_2(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["integerPartitionsAscendingDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuID0gc2VsZjsKCQlsZXQgYSA9IExpc3QobiwgMEwpOwoJCWxldCBrID0gMkw7CgkJbGV0IHkgPSBuIC0gMUw7CgkJewoJCQlrICE9IDFMCgkJfS53aGlsZVRydWUgewoJCQlrIDo9IGsgLSAxTDsKCQkJbGV0IHggPSBhW2tdICsgMUw7CgkJCXsKCQkJCSgyTCAqIHgpIDw9IHkKCQkJfS53aGlsZVRydWUgewoJCQkJYVtrXSA6PSB4OwoJCQkJeSA6PSB5IC0geDsKCQkJCWsgOj0gayArIDFMCgkJCX07CgkJCWxldCBsID0gayArIDFMOwoJCQl7CgkJCQl4IDw9IHkKCQkJfS53aGlsZVRydWUgewoJCQkJYVtrXSA6PSB4OwoJCQkJYVtsXSA6PSB5OwoJCQkJYUZ1bmN0aW9uKGEuY29weUZyb21UbygxLCBsKSk7CgkJCQl4IDo9IHggKyAxTDsKCQkJCXkgOj0geSAtIDFMCgkJCX07CgkJCXkgOj0geSArIHggLSAxTDsKCQkJYVtrXSA6PSB5ICsgMUw7CgkJCWFGdW5jdGlvbihhLmNvcHlGcm9tVG8oMSwgaykpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _n = _self;
    let _a = _List_2(_n, 0n);
    let _k = 2n;
    let _y = _hyphenMinus_2(_n, 1n);
    return _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(_k, 1n);
    }, function () {
      _k = _hyphenMinus_2(_k, 1n);
      let _x = _plusSign_2(_at_2(_a, _k), 1n);
      _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_asterisk_2(2n, _x), _y);
      }, function () {
        _putInPlace_3(_a, _k, _x);
        _y = _hyphenMinus_2(_y, _x);
        return _k = _plusSign_2(_k, 1n);
      });
      let _l = _plusSign_2(_k, 1n);
      _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_x, _y);
      }, function () {
        _putInPlace_3(_a, _k, _x);
        _putInPlace_3(_a, _l, _y);
        _aFunction_1(_copyFromTo_3(_a, 1n, _l));
        _x = _plusSign_2(_x, 1n);
        return _y = _hyphenMinus_2(_y, 1n);
      });
      _y = _hyphenMinus_2(_plusSign_2(_y, _x), 1n);
      _putInPlace_3(_a, _k, _plusSign_2(_y, 1n));
      return _aFunction_1(_copyFromTo_3(_a, 1n, _k));
    });
  },
], [
  ["integerPartitionsDescendingDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuID0gc2VsZjsKCQlsZXQgZCA9IExpc3QobiwgMUwpOwoJCWxldCBrID0gMUw7CgkJZFsxXSA6PSBuOwoJCWFGdW5jdGlvbihkLmNvcHlGcm9tVG8oMSwgMSkpOwoJCXsKCQkJayAhPSBuCgkJfS53aGlsZVRydWUgewoJCQlsZXQgbCA9IGs7CgkJCWxldCBtID0gZFtrXTsKCQkJewoJCQkJbSA9IDFMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWsgOj0gayAtIDFMOwoJCQkJbSA6PSBkW2tdCgkJCX07CgkJCWxldCBuUHJpbWUgPSBtICsgbCAtIGsuTDsKCQkJbSA6PSBtIC0gMUw7CgkJCXsKCQkJCW0gPCBuUHJpbWUKCQkJfS53aGlsZVRydWUgewoJCQkJZFtrXSA6PSBtOwoJCQkJblByaW1lIDo9IG5QcmltZSAtIG07CgkJCQlrIDo9IGsgKyAxTAoJCQl9OwoJCQlkW2tdIDo9IG5QcmltZTsKCQkJYUZ1bmN0aW9uKGQuY29weUZyb21UbygxLCBrKSkKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _n = _self;
    let _d = _List_2(_n, 1n);
    let _k = 1n;
    _putInPlace_3(_d, 1n, _n);
    _aFunction_1(_copyFromTo_3(_d, 1n, 1n));
    return _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(_k, _n);
    }, function () {
      let _l = _k;
      let _m = _at_2(_d, _k);
      _whileTrue_2(function () {
        return _equalsSign_2(_m, 1n);
      }, function () {
        _k = _hyphenMinus_2(_k, 1n);
        return _m = _at_2(_d, _k);
      });
      let _nPrime = _hyphenMinus_2(_plusSign_2(_m, _l), _L_1(_k));
      _m = _hyphenMinus_2(_m, 1n);
      _whileTrue_2(function () {
        return _lessThanSign_2(_m, _nPrime);
      }, function () {
        _putInPlace_3(_d, _k, _m);
        _nPrime = _hyphenMinus_2(_nPrime, _m);
        return _k = _plusSign_2(_k, 1n);
      });
      _putInPlace_3(_d, _k, _nPrime);
      return _aFunction_1(_copyFromTo_3(_d, 1n, _k));
    });
  },
], [
  ["integerPartitionsDimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSB7IDpsIHwKCQkJbGV0IG4gPSBsLnNpemU7CgkJCWwuc3VtLmZhY3RvcmlhbCAvLyBSYW5nZSgxLCBuLCAxKS5wcm9kdWN0IHsgOmkgfAoJCQkJbGV0IG0gPSBsW2ldOwoJCQkJUmFuZ2UoMSwgbSwgMSkucHJvZHVjdCB7IDpqIHwKCQkJCQkxICsgbSAtIGogKyBSYW5nZShpICsgMSwgbiwgMSkuY291bnQgeyA6ayB8CgkJCQkJCWxba10gPj0gagoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJbGV0IGcgPSB7IDpuIDppIDpsIHwKCQkJKG4gPSAwIHwgeyBpID0gMSB9KS5pZiB7CgkJCQlbaChsICsrIExpc3QobiwgMSkpXQoJCQl9IHsKCQkJCShpIDwgMSkuaWYgewoJCQkJCVswXQoJCQkJfSB7CgkJCQkJUmFuZ2UoMCwgbiAvLyBpLCAxKS5jb2xsZWN0IHsgOmogfAoJCQkJCQlnKG4gLSAoaSAqIGopLCBpIC0gMSwgbCArKyBMaXN0KGosIGkpKQoJCQkJCX0uY2F0ZW5hdGUKCQkJCX0KCQkJfQoJCX07CgkJZyhzZWxmLCBzZWxmLCBbXSkKCX0=",
  function (_self) {
    let _h_1 = function (_l) {
      let _n = _size_1(_l);
      return _solidusSolidus_2(
        _factorial_1(_sum_1(_l)),
        _product_2(_Range_3(1n, _n, 1n), function (_i) {
          let _m = _at_2(_l, _i);
          return _product_2(_Range_3(1n, _m, 1n), function (_j) {
            return _plusSign_2(
              _hyphenMinus_2(_plusSign_2(1n, _m), _j),
              _count_2(_Range_3(_plusSign_2(_i, 1n), _n, 1n), function (_k) {
                return _greaterThanSignEqualsSign_2(_at_2(_l, _k), _j);
              }),
            );
          });
        }),
      );
    };
    sl.splArityCheck(
      _h_1,
      1,
      "Initializer: _h_1",
    );
    let _g_3 = function (_n, _i, _l) {
      return _if_3(
        _verticalLine_2(_equalsSign_2(_n, 0n), function () {
          return _equalsSign_2(_i, 1n);
        }),
        function () {
          return [_h_1(_plusSignPlusSign_2(_l, _List_2(_n, 1n)))];
        },
        function () {
          return _if_3(_lessThanSign_2(_i, 1n), function () {
            return [0n];
          }, function () {
            return _catenate_1(
              _collect_2(
                _Range_3(0n, _solidusSolidus_2(_n, _i), 1n),
                function (_j) {
                  return _g_3(
                    _hyphenMinus_2(_n, _asterisk_2(_i, _j)),
                    _hyphenMinus_2(_i, 1n),
                    _plusSignPlusSign_2(_l, _List_2(_j, _i)),
                  );
                },
              ),
            );
          });
        },
      );
    };
    sl.splArityCheck(
      _g_3,
      3,
      "Initializer: _g_3",
    );
    return _g_3(_self, _self, []);
  },
], [
  ["integerPartitionsExactly"],
  ["j", "i"],
  "eyA6aiA6aSB8CgkJbGV0IGYgPSB7IDp0IDptIDpuIHwKCQkJKAoJCQkJbSA9IDFMICYgewoJCQkJCXQgPSBuCgkJCQl9CgkJCSkuaWYgewoJCQkJW1t0XV0KCQkJfSB7CgkJCQkoCgkJCQkJbiA8IG0gfCB7CgkJCQkJCW4gPCAxTCB8IHsKCQkJCQkJCW0gPCAxTCB8IHsKCQkJCQkJCQl0IDwgMUwKCQkJCQkJCX0KCQkJCQkJfQoJCQkJCX0KCQkJCSkuaWYgewoJCQkJCVtdCgkJCQl9IHsKCQkJCQlmKHQsIG0gLSAxTCwgbiAtIHQpLmNvbGxlY3QgeyA6ciB8CgkJCQkJCShbdF0gKysgcikKCQkJCQl9ICsrIGYodCAtIDFMLCBtLCBuKQoJCQkJfQoJCQl9CgkJfTsKCQlmKGogLSBpICsgMUwsIGksIGopCgl9",
  function (_j, _i) {
    let _f_3 = function (_t, _m, _n) {
      return _if_3(
        _ampersand_2(_equalsSign_2(_m, 1n), function () {
          return _equalsSign_2(_t, _n);
        }),
        function () {
          return [[_t]];
        },
        function () {
          return _if_3(
            _verticalLine_2(_lessThanSign_2(_n, _m), function () {
              return _verticalLine_2(_lessThanSign_2(_n, 1n), function () {
                return _verticalLine_2(_lessThanSign_2(_m, 1n), function () {
                  return _lessThanSign_2(_t, 1n);
                });
              });
            }),
            function () {
              return [];
            },
            function () {
              return _plusSignPlusSign_2(
                _collect_2(
                  _f_3(_t, _hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, _t)),
                  function (_r) {
                    return (_plusSignPlusSign_2([_t], _r));
                  },
                ),
                _f_3(_hyphenMinus_2(_t, 1n), _m, _n),
              );
            },
          );
        },
      );
    };
    sl.splArityCheck(
      _f_3,
      3,
      "Initializer: _f_3",
    );
    return _f_3(_plusSign_2(_hyphenMinus_2(_j, _i), 1n), _i, _j);
  },
], [
  ["integerPartitionsOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyUGFydGl0aW9ucy5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guYWxsU2F0aXNmeShpc09kZC8xKQoJCX0KCX0=",
  function (_self) {
    return _select_2(_integerPartitions_1(_self), function (_each) {
      return _allSatisfy_2(_each, _isOdd_1);
    });
  },
], [
  ["integerPartitionsRecursive"],
  ["n"],
  "eyA6biB8CgkJMUwudG8obikuY29sbGVjdENhdGVuYXRlIHsgOmsgfAoJCQluLmludGVnZXJQYXJ0aXRpb25zRXhhY3RseShrKQoJCX0KCX0=",
  function (_n) {
    return _collectCatenate_2(_to_2(1n, _n), function (_k) {
      return _integerPartitionsExactly_2(_n, _k);
    });
  },
], [
  ["integerPartitionsStrict"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyUGFydGl0aW9ucy5zZWxlY3QoaXNEdXBsaWNhdGVGcmVlLzEpCgl9",
  function (_self) {
    return _select_2(_integerPartitions_1(_self), _isDuplicateFree_1);
  },
], [
  ["partitionFunctionP"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcCA9IHsgOm4gOmsgfAoJCQkoayA+IG4pLmlmIHsKCQkJCTBMCgkJCX0gewoJCQkJKGsgPSBuKS5pZiB7CgkJCQkJMUwKCQkJCX0gewoJCQkJCShrID0gMEwpLmlmIHsKCQkJCQkJMEwKCQkJCQl9IHsKCQkJCQkJcChuIC0gMUwsIGsgLSAxTCkgKyBwKG4gLSBrLCBrKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJcChzZWxmLCBhbkludGVnZXIpCgl9",
  function (_self, _anInteger) {
    let _p_2 = function (_n, _k) {
      return _if_3(_greaterThanSign_2(_k, _n), function () {
        return 0n;
      }, function () {
        return _if_3(_equalsSign_2(_k, _n), function () {
          return 1n;
        }, function () {
          return _if_3(_equalsSign_2(_k, 0n), function () {
            return 0n;
          }, function () {
            return _plusSign_2(
              _p_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
              _p_2(_hyphenMinus_2(_n, _k), _k),
            );
          });
        });
      });
    };
    sl.splArityCheck(
      _p_2,
      2,
      "Initializer: _p_2",
    );
    return _p_2(_self, _anInteger);
  },
], [
  ["partitionFunctionP", "partitionsP"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBMaXN0KG4gKyAxTCwgbmlsKTsKCQlhWzFdIDo9IDFMOwoJCTFMLnRvRG8obikgeyA6aSB8CgkJCWxldCBrID0gMUw7CgkJCWxldCBzID0gMUw7CgkJCWFbaSArIDFMXSA6PSAwTDsKCQkJewoJCQkJcyA8PSBpCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWsuaXNPZGQuaWYgewoJCQkJCWFbaSArIDFMXSA6PSBhW2kgKyAxTF0gKyBhW2kgLSBzICsgMUxdCgkJCQl9IHsKCQkJCQlhW2kgKyAxTF0gOj0gYVtpICsgMUxdIC0gYVtpIC0gcyArIDFMXQoJCQkJfTsKCQkJCShrID4gMEwpLmlmIHsKCQkJCQlzIDo9IHMgKyBrOwoJCQkJCWsgOj0gay4tCgkJCQl9IHsKCQkJCQlrIDo9IDFMIC0gazsKCQkJCQlzIDo9IGsgKiAoM0wgKiBrIC0gMUwpIC8vIDJMCgkJCQl9CgkJCX0KCQl9OwoJCWFbbiArIDFMXQoJfQ==",
  function (_n) {
    let _a = _List_2(_plusSign_2(_n, 1n), null);
    _putInPlace_3(_a, 1n, 1n);
    _toDo_3(1n, _n, function (_i) {
      let _k = 1n;
      let _s = 1n;
      _putInPlace_3(_a, _plusSign_2(_i, 1n), 0n);
      return _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_s, _i);
      }, function () {
        _if_3(_isOdd_1(_k), function () {
          return _putInPlace_3(
            _a,
            _plusSign_2(_i, 1n),
            _plusSign_2(
              _at_2(_a, _plusSign_2(_i, 1n)),
              _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
            ),
          );
        }, function () {
          return _putInPlace_3(
            _a,
            _plusSign_2(_i, 1n),
            _hyphenMinus_2(
              _at_2(_a, _plusSign_2(_i, 1n)),
              _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
            ),
          );
        });
        return _if_3(_greaterThanSign_2(_k, 0n), function () {
          _s = _plusSign_2(_s, _k);
          return _k = _hyphenMinus_1(_k);
        }, function () {
          _k = _hyphenMinus_2(1n, _k);
          return _s = _solidusSolidus_2(
            _asterisk_2(_k, _hyphenMinus_2(_asterisk_2(3n, _k), 1n)),
            2n,
          );
        });
      });
    });
    return _at_2(_a, _plusSign_2(_n, 1n));
  },
], [
  ["partitionFunctionQ", "partitionsQ"],
  ["n"],
  "eyA6biB8CgkJKG4gPCAxTCkuaWYgewoJCQkxTAoJCX0gewoJCQkxTC50byhuKS5zdW0geyA6ayB8CgkJCQlwYXJ0aXRpb25GdW5jdGlvblEobiwgaykKCQkJfQoJCX0KCX0=",
  function (_n) {
    return _if_3(_lessThanSign_2(_n, 1n), function () {
      return 1n;
    }, function () {
      return _sum_2(_to_2(1n, _n), function (_k) {
        return _partitionFunctionQ_2(_n, _k);
      });
    });
  },
], [
  ["partitionFunctionQ"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJcGFydGl0aW9uRnVuY3Rpb25QKAoJCQluIC0gaW50ZWdlckJpbm9taWFsKGssIDJMKSwKCQkJawoJCSkKCX0=",
  function (_n, _k) {
    return _partitionFunctionP_2(
      _hyphenMinus_2(_n, _integerBinomial_2(_k, 2n)),
      _k,
    );
  },
]]);
_declareMethodList_3(["List"], "IntegerPartition", [[
  ["bulgarianSolitaire"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBbc2VsZi5zaXplXTsKCQlsZXQgYiA9IChzZWxmIC0gMSkud2l0aG91dCEoMCk7CgkJKGEgKysgYikucmV2ZXJzZVNvcnQKCX0=",
  function (_self) {
    let _a = [_size_1(_self)];
    let _b = _withoutInPlace_2(_hyphenMinus_2(_self, 1n), 0n);
    return _reverseSort_1(_plusSignPlusSign_2(_a, _b));
  },
], [
  ["conjugatePartition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBqID0gc2VsZi5zaXplOwoJCWxldCBkb25lID0gZmFsc2U7CgkJKGogPD0gMCkuaWYgewoJCQlhbnN3ZXIKCQl9IHsKCQkJewoJCQkJZG9uZQoJCQl9LndoaWxlRmFsc2UgewoJCQkJYW5zd2VyLmFkZCEoaik7CgkJCQl7CgkJCQkJZG9uZS5ub3QgJiB7CgkJCQkJCWFuc3dlci5zaXplID49IHNlbGZbal0KCQkJCQl9CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJaiA6PSBqIC0gMTsKCQkJCQkoaiA9IDApLmlmVHJ1ZSB7CgkJCQkJCWRvbmUgOj0gdHJ1ZQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    let _j = _size_1(_self);
    let _done = false;
    _if_3(_lessThanSignEqualsSign_2(_j, 0n), function () {
      return _answer;
    }, function () {
      return _whileFalse_2(function () {
        return _done;
      }, function () {
        _addInPlace_2(_answer, _j);
        return _whileTrue_2(function () {
          return _ampersand_2(_not_1(_done), function () {
            return _greaterThanSignEqualsSign_2(
              _size_1(_answer),
              _at_2(_self, _j),
            );
          });
        }, function () {
          _j = _hyphenMinus_2(_j, 1n);
          return _ifTrue_2(_equalsSign_2(_j, 0n), function () {
            return _done = true;
          });
        });
      });
    });
    return _answer;
  },
], [
  ["durfeeSquare"],
  ["p"],
  "eyA6cCB8CgkJbGV0IGsgPSBwLnNpemU7CgkJbGV0IGkgPSAxOwoJCXsKCQkJaSA8PSBrICYgewoJCQkJcFtpXSA+PSBpCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWkgOj0gaSArIDEKCQl9OwoJCWkgLSAxCgl9",
  function (_p) {
    let _k = _size_1(_p);
    let _i = 1n;
    _whileTrue_2(function () {
      return _ampersand_2(_lessThanSignEqualsSign_2(_i, _k), function () {
        return _greaterThanSignEqualsSign_2(_at_2(_p, _i), _i);
      });
    }, function () {
      return _i = _plusSign_2(_i, 1n);
    });
    return _hyphenMinus_2(_i, 1n);
  },
], [
  ["dysonCrank"],
  ["p"],
  "eyA6cCB8CgkJbGV0IG9tZWdhID0gcC5vY2N1cnJlbmNlc09mKDEpOwoJCShvbWVnYSA9IDApLmlmIHsKCQkJcC5tYXgKCQl9IHsKCQkJbGV0IG11ID0gcC5jb3VudCB7IDp4IHwKCQkJCXggPiBvbWVnYQoJCQl9OwoJCQltdSAtIG9tZWdhCgkJfQoJfQ==",
  function (_p) {
    let _omega = _occurrencesOf_2(_p, 1n);
    return _if_3(_equalsSign_2(_omega, 0n), function () {
      return _max_1(_p);
    }, function () {
      let _mu = _count_2(_p, function (_x) {
        return _greaterThanSign_2(_x, _omega);
      });
      return _hyphenMinus_2(_mu, _omega);
    });
  },
], [
  ["ferrersDiagram"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLnNpemU7CgkJMC50b0NvbGxlY3QobSAtIDEpIHsgOmkgfAoJCQkxLnRvQ29sbGVjdChzZWxmW20gLSBpXSkgeyA6aiB8CgkJCQlEaXNrKFtqLCBpXSwgMC4yNSkKCQkJfQoJCX0uTGluZURyYXdpbmcKCX0=",
  function (_self) {
    let _m = _size_1(_self);
    return _LineDrawing_1(
      _toCollect_3(0n, _hyphenMinus_2(_m, 1n), function (_i) {
        return _toCollect_3(
          1n,
          _at_2(_self, _hyphenMinus_2(_m, _i)),
          function (_j) {
            return _Disk_2([_j, _i], 0.25);
          },
        );
      }),
    );
  },
], [
  ["heinzNumber"],
  ["p"],
  "eyA6cCB8CgkJcC5wcmltZS5wcm9kdWN0Cgl9",
  function (_p) {
    return _product_1(_prime_1(_p));
  },
], [
  ["hookLengthFormula"],
  ["p"],
  "eyA6cCB8CgkJbGV0IG4gPSBwLnN1bTsKCQlsZXQgaCA9IHAuaG9va0xlbmd0aHMuY2F0ZW5hdGU7CgkJbi4hIC8vIGgucHJvZHVjdAoJfQ==",
  function (_p) {
    let _n = _sum_1(_p);
    let _h = _catenate_1(_hookLengths_1(_p));
    return _solidusSolidus_2(_exclamationMark_1(_n), _product_1(_h));
  },
], [
  ["hookLengths"],
  ["p"],
  "eyA6cCB8CgkJbGV0IGMgPSBwLmNvbmp1Z2F0ZVBhcnRpdGlvbjsKCQlsZXQgbSA9IHAuc2l6ZTsKCQkxLnRvQ29sbGVjdChtKSB7IDppIHwKCQkJbGV0IG4gPSBwW2ldOwoJCQkxLnRvQ29sbGVjdChuKSB7IDpqIHwKCQkJCXBbaV0gLSBpICsgY1tqXSAtIGogKyAxCgkJCX0KCQl9Cgl9",
  function (_p) {
    let _c = _conjugatePartition_1(_p);
    let _m = _size_1(_p);
    return _toCollect_3(1n, _m, function (_i) {
      let _n = _at_2(_p, _i);
      return _toCollect_3(1n, _n, function (_j) {
        return _plusSign_2(
          _hyphenMinus_2(
            _plusSign_2(_hyphenMinus_2(_at_2(_p, _i), _i), _at_2(_c, _j)),
            _j,
          ),
          1n,
        );
      });
    });
  },
], [
  ["integerPartitionRank"],
  ["p", "method"],
  "eyA6cCA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknSGVpbnonIC0+IHsKCQkJCQlwLmhlaW56TnVtYmVyCgkJCQl9LAoJCQkJJ0thcnR0dW5lbkFzY2VuZGluZycgLT4gewoJCQkJCXAuaW50ZWdlclBhcnRpdGlvblJhbmtLYXJ0dHVuZW5Bc2NlbmRpbmcKCQkJCX0sCgkJCQknS2FydHR1bmVuJyAtPiB7CgkJCQkJcC5yZXZlcnNlLmludGVnZXJQYXJ0aXRpb25SYW5rS2FydHR1bmVuQXNjZW5kaW5nCgkJCQl9CgkJCV0KCQkpCgl9",
  function (_p, _method) {
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2("Heinz", function () {
        return _heinzNumber_1(_p);
      }),
      _hyphenMinusGreaterThanSign_2("KarttunenAscending", function () {
        return _integerPartitionRankKarttunenAscending_1(_p);
      }),
      _hyphenMinusGreaterThanSign_2("Karttunen", function () {
        return _integerPartitionRankKarttunenAscending_1(_reverse_1(_p));
      }),
    ]);
  },
], [
  ["integerPartitionRankKarttunenAscending"],
  ["p"],
  "eyA6cCB8CgkJbGV0IG4gPSAwOwoJCWxldCBwYXJpdHkgPSBwLnNpemUgJSAyOwoJCWxldCBxID0gMTsKCQlsZXQgaiA9IDE7CgkJcC5kbyB7IDppIHwKCQkJbGV0IHJ1bkxlbmd0aCA9IChpIC0gaikgKyAxOwoJCQkoMCAhPSBwYXJpdHkpLmlmVHJ1ZSB7CgkJCQluIDo9IG4gKyAoKCgyIF4gcnVuTGVuZ3RoKSAtIDEpICogcSkKCQkJfTsKCQkJcSA6PSBxIDw8IHJ1bkxlbmd0aDsKCQkJaiA6PSBpOwoJCQlwYXJpdHkgOj0gMSAtIHBhcml0eQoJCX07CgkJbgoJfQ==",
  function (_p) {
    let _n = 0n;
    let _parity = _percentSign_2(_size_1(_p), 2n);
    let _q = 1n;
    let _j = 1n;
    _do_2(_p, function (_i) {
      let _runLength = _plusSign_2(_hyphenMinus_2(_i, _j), 1n);
      _ifTrue_2(_exclamationMarkEqualsSign_2(0n, _parity), function () {
        return _n = _plusSign_2(
          _n,
          _asterisk_2(
            _hyphenMinus_2(_circumflexAccent_2(2n, _runLength), 1n),
            _q,
          ),
        );
      });
      _q = _lessThanSignLessThanSign_2(_q, _runLength);
      _j = _i;
      return _parity = _hyphenMinus_2(1n, _parity);
    });
    return _n;
  },
]]);
