/*  Requires: Interval  */

_declareMethodList_3(["@Number"], "WindowFunction", [[
  ["bartlettHannWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQlsZXQgYTAgPSAwLjYyOwoJCQlsZXQgYTEgPSAwLjQ4OwoJCQlsZXQgYTIgPSAwLjM4OwoJCQlhMAoJCQktIChhMSAqIHNlbGYuYWJzKQoJCQkrIChhMiAqICgyLjAucGkgKiBzZWxmKS5jb3MpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      let _a0 = 0.62;
      let _a1 = 0.48;
      let _a2 = 0.38;
      return _plusSign_2(
        _hyphenMinus_2(_a0, _asterisk_2(_a1, _abs_1(_self))),
        _asterisk_2(_a2, _cos_1(_asterisk_2(_pi_1(2.0), _self))),
      );
    });
  },
], [
  ["bartlettWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQkoc2VsZiAgPiAwLjApLmlmIHsKCQkJCTEuMCAtICgyLjAgKiBzZWxmKQoJCQl9IHsKCQkJCTEuMCArICgyLjAgKiBzZWxmKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return _if_3(_greaterThanSign_2(_self, 0.0), function () {
        return _hyphenMinus_2(1.0, _asterisk_2(2.0, _self));
      }, function () {
        return _plusSign_2(1.0, _asterisk_2(2.0, _self));
      });
    });
  },
], [
  ["blackmanHarrisWindow"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQlsZXQgYTAgPSAwLjM1ODc1OwoJCQlsZXQgYTEgPSAwLjQ4ODI5OwoJCQlsZXQgYTIgPSAwLjE0MTI4OwoJCQlsZXQgYTMgPSAwLjAxMTY4OwoJCQlhMAoJCQkrIChhMSAqICgyLjAucGkgKiB4KS5jb3MpCgkJCSsgKGEyICogKDQuMC5waSAqIHgpLmNvcykKCQkJKyAoYTMgKiAoNi4wLnBpICogeCkuY29zKQoJCX0KCX0=",
  function (_x) {
    return _if_3(_greaterThanSign_2(_abs_1(_x), 0.5), function () {
      return 0.0;
    }, function () {
      let _a0 = 0.35875;
      let _a1 = 0.48829;
      let _a2 = 0.14128;
      let _a3 = 0.01168;
      return _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _a0,
            _asterisk_2(_a1, _cos_1(_asterisk_2(_pi_1(2.0), _x))),
          ),
          _asterisk_2(_a2, _cos_1(_asterisk_2(_pi_1(4.0), _x))),
        ),
        _asterisk_2(_a3, _cos_1(_asterisk_2(_pi_1(6.0), _x))),
      );
    });
  },
], [
  ["blackmanNuttallWindow"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSBbMC4zNjM1ODE5IDAuNDg5MTc3NSAwLjEzNjU5OTUgMC4wMTA2NDExXTsKCQlnZW5lcmFsQ29zaW5lV2luZG93KHgsIGEpCgl9",
  function (_x) {
    let _a = [0.3635819, 0.4891775, 0.1365995, 0.0106411];
    return _generalCosineWindow_2(_x, _a);
  },
], [
  ["blackmanWindow"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEwID0gMC40MjsKCQlsZXQgYTEgPSAwLjU7CgkJbGV0IGEyID0gMC4wODsKCQkoeC5hYnMgPiAwLjUpLmlmIHsKCQkJMC4wCgkJfSB7CgkJCWEwCgkJCSsgKGExICogKDIuMC5waSAqIHgpLmNvcykKCQkJKyAoYTIgKiAoNC4wLnBpICogeCkuY29zKQoJCX0KCX0=",
  function (_x) {
    let _a0 = 0.42;
    let _a1 = 0.5;
    let _a2 = 0.08;
    return _if_3(_greaterThanSign_2(_abs_1(_x), 0.5), function () {
      return 0.0;
    }, function () {
      return _plusSign_2(
        _plusSign_2(_a0, _asterisk_2(_a1, _cos_1(_asterisk_2(_pi_1(2.0), _x)))),
        _asterisk_2(_a2, _cos_1(_asterisk_2(_pi_1(4.0), _x))),
      );
    });
  },
], [
  ["bohmanWindow"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQlsZXQgbSA9IHguc2lnbjsKCQkJbGV0IGEgPSBtICogKDIuMC5waSAqIHgpLnNpbjsKCQkJbGV0IGIgPSBtICogMi4wLnBpICogeCAqICgyLjAucGkgKiB4KS5jb3M7CgkJCWxldCBjID0gMS4wLnBpICogKDIuMC5waSAqIHgpLmNvczsKCQkJKGEgLSBiICsgYykgLyAxLjAucGkKCQl9Cgl9",
  function (_x) {
    return _if_3(_greaterThanSign_2(_abs_1(_x), 0.5), function () {
      return 0.0;
    }, function () {
      let _m = _sign_1(_x);
      let _a = _asterisk_2(_m, _sin_1(_asterisk_2(_pi_1(2.0), _x)));
      let _b = _asterisk_2(
        _asterisk_2(_asterisk_2(_m, _pi_1(2.0)), _x),
        _cos_1(_asterisk_2(_pi_1(2.0), _x)),
      );
      let _c = _asterisk_2(_pi_1(1.0), _cos_1(_asterisk_2(_pi_1(2.0), _x)));
      return _solidus_2(_plusSign_2(_hyphenMinus_2(_a, _b), _c), _pi_1(1.0));
    });
  },
], [
  ["cosineWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCShzZWxmLmFicyA+IDAuNSkuaWYgewoJCQkwLjAKCQl9IHsKCQkJc2VsZi5waS5jb3MgXiBhbHBoYQoJCX0KCX0=",
  function (_self, _alpha) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return _circumflexAccent_2(_cos_1(_pi_1(_self)), _alpha);
    });
  },
], [
  ["cosineWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3NpbmVXaW5kb3coMS4wKQoJfQ==",
  function (_self) {
    return _cosineWindow_2(_self, 1.0);
  },
], [
  ["dirichletWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQkxLjAKCQl9Cgl9",
  function (_self) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return 1.0;
    });
  },
], [
  ["flatTopWindow"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQlsZXQgYTAgPSAwLjIxNTU3ODk1OwoJCQlsZXQgYTEgPSAwLjQxNjYzMTU4OwoJCQlsZXQgYTIgPSAwLjI3NzI2MzE1ODsKCQkJbGV0IGEzID0gMC4wODM1Nzg5NDc7CgkJCWxldCBhNCA9IDAuMDA2OTQ3MzY4OwoJCQlhMAoJCQkrIChhMSAqICgyLjAucGkgKiB4KS5jb3MpCgkJCSsgKGEyICogKDQuMC5waSAqIHgpLmNvcykKCQkJKyAoYTMgKiAoNi4wLnBpICogeCkuY29zKQoJCQkrIChhNCAqICg4LjAucGkgKiB4KS5jb3MpCgkJfQoJfQ==",
  function (_x) {
    return _if_3(_greaterThanSign_2(_abs_1(_x), 0.5), function () {
      return 0.0;
    }, function () {
      let _a0 = 0.21557895;
      let _a1 = 0.41663158;
      let _a2 = 0.277263158;
      let _a3 = 0.083578947;
      let _a4 = 0.006947368;
      return _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(
              _a0,
              _asterisk_2(_a1, _cos_1(_asterisk_2(_pi_1(2.0), _x))),
            ),
            _asterisk_2(_a2, _cos_1(_asterisk_2(_pi_1(4.0), _x))),
          ),
          _asterisk_2(_a3, _cos_1(_asterisk_2(_pi_1(6.0), _x))),
        ),
        _asterisk_2(_a4, _cos_1(_asterisk_2(_pi_1(8.0), _x))),
      );
    });
  },
], [
  ["gaussianWindow"],
  ["self", "sigma"],
  "eyA6c2VsZiA6c2lnbWEgfAoJCShzZWxmLmFicyA+IDAuNSkuaWYgewoJCQkwLjAKCQl9IHsKCQkJKHNlbGYuc3F1YXJlIC8gKDIuMCAqIHNpZ21hLnNxdWFyZSkpLm5lZ2F0ZS5leHAKCQl9Cgl9",
  function (_self, _sigma) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return _exp_1(
        _negate_1(
          _solidus_2(_square_1(_self), _asterisk_2(2.0, _square_1(_sigma))),
        ),
      );
    });
  },
], [
  ["gaussianWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nYXVzc2lhbldpbmRvdygzLjAgLyAxMC4wKQoJfQ==",
  function (_self) {
    return _gaussianWindow_2(_self, _solidus_2(3.0, 10.0));
  },
], [
  ["generalCosineWindow"],
  ["x", "a"],
  "eyA6eCA6YSB8CgkJKHguYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQlsZXQgeSA9IGFbMUxdOwoJCQkyTC50b0RvKGEuc2l6ZSkgeyA6ayB8CgkJCQlsZXQgbiA9IChrIC0gMS4wKSAqIDIuMDsKCQkJCXkgOj0geSArIChhW2tdICogKG4ucGkgKiB4KS5jb3MpCgkJCX07CgkJCXkKCQl9Cgl9",
  function (_x, _a) {
    return _if_3(_greaterThanSign_2(_abs_1(_x), 0.5), function () {
      return 0.0;
    }, function () {
      let _y = _at_2(_a, 1n);
      _toDo_3(2n, _size_1(_a), function (_k) {
        let _n = _asterisk_2(_hyphenMinus_2(_k, 1.0), 2.0);
        return _y = _plusSign_2(
          _y,
          _asterisk_2(_at_2(_a, _k), _cos_1(_asterisk_2(_pi_1(_n), _x))),
        );
      });
      return _y;
    });
  },
], [
  ["hammingWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzID4gMC41KS5pZiB7CgkJCTAuMAoJCX0gewoJCQkoMjEuMCAvIDQ2LjApCgkJCSogKDIuMC5waSAqIHNlbGYpLmNvcwoJCQkrICgyNS4wIC8gNDYuMCkKCQl9Cgl9",
  function (_self) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return _plusSign_2(
        _asterisk_2(
          _solidus_2(21.0, 46.0),
          _cos_1(_asterisk_2(_pi_1(2.0), _self)),
        ),
        _solidus_2(25.0, 46.0),
      );
    });
  },
], [
  ["hannWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCShzZWxmLmFicyA+IDAuNSkuaWYgewoJCQkwLjAKCQl9IHsKCQkJbGV0IGMgPSAoMi4wLnBpICogc2VsZikuY29zOwoJCQlhbHBoYSAtIChhbHBoYSAqIGMpICsgYwoJCX0KCX0=",
  function (_self, _alpha) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      let _c = _cos_1(_asterisk_2(_pi_1(2.0), _self));
      return _plusSign_2(_hyphenMinus_2(_alpha, _asterisk_2(_alpha, _c)), _c);
    });
  },
], [
  ["hannWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYW5uV2luZG93KDAuNSkKCX0=",
  function (_self) {
    return _hannWindow_2(_self, 0.5);
  },
], [
  ["kaiserWindow"],
  ["x", "a"],
  "eyA6eCA6YSB8CgkJKHguYWJzIDw9IDAuNSkuaWYgewoJCQkwTC5iZXNzZWxJKAoJCQkJKDEuMCAtICgyLjAgKiB4KSkuc3FydAoJCQkJKiAoMS4wICsgKDIuMCAqIHgpKS5zcXJ0CgkJCQkqIGEKCQkJKSAvIDBMLmJlc3NlbEkoYSkKCQl9IHsKCQkJMC4wCgkJfQoJfQ==",
  function (_x, _a) {
    return _if_3(_lessThanSignEqualsSign_2(_abs_1(_x), 0.5), function () {
      return _solidus_2(
        _besselI_2(
          0n,
          _asterisk_2(
            _asterisk_2(
              _sqrt_1(_hyphenMinus_2(1.0, _asterisk_2(2.0, _x))),
              _sqrt_1(_plusSign_2(1.0, _asterisk_2(2.0, _x))),
            ),
            _a,
          ),
        ),
        _besselI_2(0n, _a),
      );
    }, function () {
      return 0.0;
    });
  },
], [
  ["kaiserWindow"],
  ["x"],
  "eyA6eCB8CgkJeC5rYWlzZXJXaW5kb3coMy4wKQoJfQ==",
  function (_x) {
    return _kaiserWindow_2(_x, 3.0);
  },
], [
  ["lanczosWindow"],
  ["x"],
  "eyA6eCB8CgkJKHggPSAwLjApLmlmIHsKCQkJMS4wCgkJfSB7CgkJCSh4LmFicyA8PSAwLjUpLmlmIHsKCQkJCWxldCB6ID0gMi4wLnBpICogeDsKCQkJCXouc2luIC8gegoJCQl9IHsKCQkJCTAuMAoJCQl9CgkJfQoJfQ==",
  function (_x) {
    return _if_3(_equalsSign_2(_x, 0.0), function () {
      return 1.0;
    }, function () {
      return _if_3(_lessThanSignEqualsSign_2(_abs_1(_x), 0.5), function () {
        let _z = _asterisk_2(_pi_1(2.0), _x);
        return _solidus_2(_sin_1(_z), _z);
      }, function () {
        return 0.0;
      });
    });
  },
], [
  ["nuttallWindow"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSBbMC4zNTU3NjgsIDAuNDg3Mzk2LCAwLjE0NDIzMiwgMC4wMTI2MDRdOwoJCWdlbmVyYWxDb3NpbmVXaW5kb3coeCwgYSkKCX0=",
  function (_x) {
    let _a = [0.355768, 0.487396, 0.144232, 0.012604];
    return _generalCosineWindow_2(_x, _a);
  },
], [
  ["parzenWindow"],
  ["x"],
  "eyA6eCB8CgkJWwoJCQl7IHguYWJzID4gMC41IH0gLT4gewoJCQkJMC4wCgkJCX0sCgkJCXsgeC5pc0JldHdlZW4oMC4yNSwgMC41KSB9IC0+IHsKCQkJCS0yLjAgKiAoKDIuMCAqIHgpIC0gMS4wKS5jdWJlCgkJCX0sCgkJCXsgeC5pc0JldHdlZW4oLTAuNSwgLTAuMjUpIH0gLT4gewoJCQkJMi4wICogKCgyLjAgKiB4KSArIDEuMCkuY3ViZQoJCQl9LAoJCQl7IHguaXNCZXR3ZWVuKC0wLjI1LCAwLjApIH0gLT4gewoJCQkJMC4wIC0gKDQ4LjAgKiB4LmN1YmUpIC0gKDI0LjAgKiB4LnNxdWFyZSkgKyAxLjAKCQkJfSwKCQkJeyB4LmlzQmV0d2VlbigwLjAsIDAuMjUpIH0gLT4gewoJCQkJKDQ4LjAgKiB4LmN1YmUpIC0gKDI0LjAgKiB4LnNxdWFyZSkgKyAxLjAKCQkJfQoJCV0ud2hpY2gKCX0=",
  function (_x) {
    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _greaterThanSign_2(_abs_1(_x), 0.5);
      }, function () {
        return 0.0;
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isBetween_3(_x, 0.25, 0.5);
      }, function () {
        return _asterisk_2(
          -2.0,
          _cube_1(_hyphenMinus_2(_asterisk_2(2.0, _x), 1.0)),
        );
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isBetween_3(_x, -0.5, -0.25);
      }, function () {
        return _asterisk_2(
          2.0,
          _cube_1(_plusSign_2(_asterisk_2(2.0, _x), 1.0)),
        );
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isBetween_3(_x, -0.25, 0.0);
      }, function () {
        return _plusSign_2(
          _hyphenMinus_2(
            _hyphenMinus_2(0.0, _asterisk_2(48.0, _cube_1(_x))),
            _asterisk_2(24.0, _square_1(_x)),
          ),
          1.0,
        );
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isBetween_3(_x, 0.0, 0.25);
      }, function () {
        return _plusSign_2(
          _hyphenMinus_2(
            _asterisk_2(48.0, _cube_1(_x)),
            _asterisk_2(24.0, _square_1(_x)),
          ),
          1.0,
        );
      }),
    ]);
  },
], [
  ["planckTaperWindow"],
  ["x", "epsilon"],
  "eyA6eCA6ZXBzaWxvbiB8CgkJbGV0IHgxID0gLTAuNTsKCQlsZXQgeDIgPSAtMC41ICogKDEuMCAtICgyLjAgKiBlcHNpbG9uKSk7CgkJbGV0IHgzID0gMC41ICogKDEuMCAtICgyLjAgKiBlcHNpbG9uKSk7CgkJbGV0IHg0ID0gMC41OwoJCVsKCQkJeyB4IDw9IHgxIH0gLT4geyAwLjAgfSwKCQkJeyB4IDwgeDIgfSAtPiB7CgkJCQlsZXQgeiA9ICgoeDIgLSB4MSkgLyAoeCAtIHgxKSkgKyAoKHgyIC0geDEpIC8gKHggLSB4MikpOwoJCQkJMS4wIC8gKHouZXhwICsgMS4wKQoJCQl9LAoJCQl7IHggPD0geDMgfSAtPiB7IDEuMCB9LAoJCQl7IHggPCB4NCB9IC0+IHsKCQkJCWxldCB6ID0gKCh4MyAtIHg0KSAvICh4IC0geDMpKSArICgoeDMgLSB4NCkgLyAoeCAtIHg0KSk7CgkJCQkxLjAgLyAoei5leHAgKyAxLjApCgkJCX0sCgkJCXsgdHJ1ZSB9IC0+IHsgMC4wIH0KCQldLndoaWNoCgl9",
  function (_x, _epsilon) {
    let _x1 = -0.5;
    let _x2 = _asterisk_2(
      -0.5,
      _hyphenMinus_2(1.0, _asterisk_2(2.0, _epsilon)),
    );
    let _x3 = _asterisk_2(0.5, _hyphenMinus_2(1.0, _asterisk_2(2.0, _epsilon)));
    let _x4 = 0.5;
    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _lessThanSignEqualsSign_2(_x, _x1);
      }, function () {
        return 0.0;
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _lessThanSign_2(_x, _x2);
      }, function () {
        let _z = _plusSign_2(
          _solidus_2(_hyphenMinus_2(_x2, _x1), _hyphenMinus_2(_x, _x1)),
          _solidus_2(_hyphenMinus_2(_x2, _x1), _hyphenMinus_2(_x, _x2)),
        );
        return _solidus_2(1.0, _plusSign_2(_exp_1(_z), 1.0));
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _lessThanSignEqualsSign_2(_x, _x3);
      }, function () {
        return 1.0;
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _lessThanSign_2(_x, _x4);
      }, function () {
        let _z = _plusSign_2(
          _solidus_2(_hyphenMinus_2(_x3, _x4), _hyphenMinus_2(_x, _x3)),
          _solidus_2(_hyphenMinus_2(_x3, _x4), _hyphenMinus_2(_x, _x4)),
        );
        return _solidus_2(1.0, _plusSign_2(_exp_1(_z), 1.0));
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return true;
      }, function () {
        return 0.0;
      }),
    ]);
  },
], [
  ["raisedCosinePulse"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCXsgOnggfAoJCQl4LnNpbmNOb3JtYWxpemVkICogKChhbHBoYS5waSAqIHgpLmNvcyAvICgxLjAgLSAoKDIuMCAqIGFscGhhICogeCkgXiAyLjApKSkKCQl9Cgl9",
  function (_alpha) {
    return function (_x) {
      return _asterisk_2(
        _sincNormalized_1(_x),
        _solidus_2(
          _cos_1(_asterisk_2(_pi_1(_alpha), _x)),
          _hyphenMinus_2(
            1.0,
            _circumflexAccent_2(_asterisk_2(_asterisk_2(2.0, _alpha), _x), 2.0),
          ),
        ),
      );
    };
  },
], [
  ["sincWindow"],
  ["x", "a"],
  "eyA6eCA6YSB8CgkJKHguYWJzIDw9IDAuNSkuaWYgewoJCQkoeCAqIGEgKiAyLjApLnNpbmNOb3JtYWxpemVkCgkJfSB7CgkJCTAuMAoJCX0KCX0=",
  function (_x, _a) {
    return _if_3(_lessThanSignEqualsSign_2(_abs_1(_x), 0.5), function () {
      return _sincNormalized_1(_asterisk_2(_asterisk_2(_x, _a), 2.0));
    }, function () {
      return 0.0;
    });
  },
], [
  ["tukeyWindow"],
  ["x", "alpha"],
  "eyA6eCA6YWxwaGEgfAoJCVsKCQkJeyB4LmFicyA+IDAuNSB9IC0+IHsKCQkJCTAuMAoJCQl9LAoJCQl7IGFscGhhIDw9IDAuMCB9IC0+IHsKCQkJCTEuMAoJCQl9LAoJCQl7IGFscGhhID49IDEuMCB9IC0+IHsKCQkJCXguaGFubldpbmRvdwoJCQl9LAoJCQl7CgkJCQkoYWxwaGEgLSAoMi4wICogeCkgLSAxLjApID4gMC4wICYgewoJCQkJCXggPj0gLTAuNQoJCQkJfQoJCQl9IC0+IHsKCQkJCTAuNSAqICgoKDIuMC5waSAqICgwLjAgLSAoYWxwaGEgLyAyLjApICsgeCArIDAuNSkpIC8gYWxwaGEpLmNvcyArIDEuMCkKCQkJfSwKCQkJewoJCQkJKGFscGhhICsgKDIuMCAqIHgpIC0gMS4wKSA+IDAuMCAmIHsKCQkJCQl4IDw9IDAuNQoJCQkJfQoJCQl9IC0+IHsKCQkJCTAuNSAqICgoKDIuMC5waSAqICgoYWxwaGEgLyAyLjApICsgeCAtIDAuNSkpIC8gYWxwaGEpLmNvcyArIDEuMCkKCQkJfSwKCQkJeyB0cnVlIH0gLT4gewoJCQkJMS4wCgkJCX0KCQldLndoaWNoCgl9",
  function (_x, _alpha) {
    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _greaterThanSign_2(_abs_1(_x), 0.5);
      }, function () {
        return 0.0;
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _lessThanSignEqualsSign_2(_alpha, 0.0);
      }, function () {
        return 1.0;
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _greaterThanSignEqualsSign_2(_alpha, 1.0);
      }, function () {
        return _hannWindow_1(_x);
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _ampersand_2(
          _greaterThanSign_2(
            _hyphenMinus_2(_hyphenMinus_2(_alpha, _asterisk_2(2.0, _x)), 1.0),
            0.0,
          ),
          function () {
            return _greaterThanSignEqualsSign_2(_x, -0.5);
          },
        );
      }, function () {
        return _asterisk_2(
          0.5,
          _plusSign_2(
            _cos_1(
              _solidus_2(
                _asterisk_2(
                  _pi_1(2.0),
                  _plusSign_2(
                    _plusSign_2(
                      _hyphenMinus_2(0.0, _solidus_2(_alpha, 2.0)),
                      _x,
                    ),
                    0.5,
                  ),
                ),
                _alpha,
              ),
            ),
            1.0,
          ),
        );
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _ampersand_2(
          _greaterThanSign_2(
            _hyphenMinus_2(_plusSign_2(_alpha, _asterisk_2(2.0, _x)), 1.0),
            0.0,
          ),
          function () {
            return _lessThanSignEqualsSign_2(_x, 0.5);
          },
        );
      }, function () {
        return _asterisk_2(
          0.5,
          _plusSign_2(
            _cos_1(
              _solidus_2(
                _asterisk_2(
                  _pi_1(2.0),
                  _hyphenMinus_2(_plusSign_2(_solidus_2(_alpha, 2.0), _x), 0.5),
                ),
                _alpha,
              ),
            ),
            1.0,
          ),
        );
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return true;
      }, function () {
        return 1.0;
      }),
    ]);
  },
], [
  ["tukeyWindow"],
  ["x"],
  "eyA6eCB8CgkJdHVrZXlXaW5kb3coeCwgMi4wIC8gMy4wKQoJfQ==",
  function (_x) {
    return _tukeyWindow_2(_x, _solidus_2(2.0, 3.0));
  },
], [
  ["welchWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCShzZWxmLmFicyA+IDAuNSkuaWYgewoJCQkwLjAKCQl9IHsKCQkJKGFscGhhLnNxdWFyZSAtICg0LjAgKiBzZWxmLnNxdWFyZSkpIC8gYWxwaGEuc3F1YXJlCgkJfQoJfQ==",
  function (_self, _alpha) {
    return _if_3(_greaterThanSign_2(_abs_1(_self), 0.5), function () {
      return 0.0;
    }, function () {
      return _solidus_2(
        _hyphenMinus_2(_square_1(_alpha), _asterisk_2(4.0, _square_1(_self))),
        _square_1(_alpha),
      );
    });
  },
], [
  ["welchWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWxjaFdpbmRvdygxLjApCgl9",
  function (_self) {
    return _welchWindow_2(_self, 1.0);
  },
]]);
_declareMethodList_3(["@Collection"], "WindowFunction", [[
  ["bartlettHannWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJhcnRsZXR0SGFubldpbmRvdy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _bartlettHannWindow_1);
  },
], [
  ["bartlettWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJhcnRsZXR0V2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _bartlettWindow_1);
  },
], [
  ["blackmanHarrisWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJsYWNrbWFuSGFycmlzV2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _blackmanHarrisWindow_1);
  },
], [
  ["blackmanNuttallWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJsYWNrbWFuTnV0dGFsbFdpbmRvdy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _blackmanNuttallWindow_1);
  },
], [
  ["blackmanWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJsYWNrbWFuV2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _blackmanWindow_1);
  },
], [
  ["bohmanWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJvaG1hbldpbmRvdy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _bohmanWindow_1);
  },
], [
  ["cosineWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5jb3NpbmVXaW5kb3coYWxwaGEpCgkJfQoJfQ==",
  function (_self, _alpha) {
    return _collect_2(_self, function (_each) {
      return _cosineWindow_2(_each, _alpha);
    });
  },
], [
  ["dirichletWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGRpcmljaGxldFdpbmRvdy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _dirichletWindow_1);
  },
], [
  ["gaussianWindow"],
  ["self", "sigma"],
  "eyA6c2VsZiA6c2lnbWEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5nYXVzc2lhbldpbmRvdyhzaWdtYSkKCQl9Cgl9",
  function (_self, _sigma) {
    return _collect_2(_self, function (_each) {
      return _gaussianWindow_2(_each, _sigma);
    });
  },
], [
  ["gaussianWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGdhdXNzaWFuV2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _gaussianWindow_1);
  },
], [
  ["hammingWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhhbW1pbmdXaW5kb3cvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _hammingWindow_1);
  },
], [
  ["hannWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5oYW5uV2luZG93KGFscGhhKQoJCX0KCX0=",
  function (_self, _alpha) {
    return _collect_2(_self, function (_each) {
      return _hannWindow_2(_each, _alpha);
    });
  },
], [
  ["hannWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYW5uV2luZG93KDAuNSkKCX0=",
  function (_self) {
    return _hannWindow_2(_self, 0.5);
  },
], [
  ["kaiserWindow"],
  ["self", "a"],
  "eyA6c2VsZiA6YSB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmthaXNlcldpbmRvdyhhKQoJCX0KCX0=",
  function (_self, _a) {
    return _collect_2(_self, function (_each) {
      return _kaiserWindow_2(_each, _a);
    });
  },
], [
  ["lanczosWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGxhbmN6b3NXaW5kb3cvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _lanczosWindow_1);
  },
], [
  ["nuttallWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG51dHRhbGxXaW5kb3cvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _nuttallWindow_1);
  },
], [
  ["parzenWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHBhcnplbldpbmRvdy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _parzenWindow_1);
  },
], [
  ["planckTaperWindow"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJc2VsZi5jb2xsZWN0IHsgOnggfAoJCQl4LnBsYW5ja1RhcGVyV2luZG93KGVwc2lsb24pCgkJfQoJfQ==",
  function (_self, _epsilon) {
    return _collect_2(_self, function (_x) {
      return _planckTaperWindow_2(_x, _epsilon);
    });
  },
], [
  ["sincWindow"],
  ["self", "a"],
  "eyA6c2VsZiA6YSB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnNpbmNXaW5kb3coYSkKCQl9Cgl9",
  function (_self, _a) {
    return _collect_2(_self, function (_each) {
      return _sincWindow_2(_each, _a);
    });
  },
], [
  ["tukeyWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC50dWtleVdpbmRvdyhhbHBoYSkKCQl9Cgl9",
  function (_self, _alpha) {
    return _collect_2(_self, function (_each) {
      return _tukeyWindow_2(_each, _alpha);
    });
  },
], [
  ["tukeyWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHR1a2V5V2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _tukeyWindow_1);
  },
], [
  ["welchWindow"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC53ZWxjaFdpbmRvdyhhbHBoYSkKCQl9Cgl9",
  function (_self, _alpha) {
    return _collect_2(_self, function (_each) {
      return _welchWindow_2(_each, _alpha);
    });
  },
], [
  ["welchWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHdlbGNoV2luZG93LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _welchWindow_1);
  },
]]);
_declareMethodList_3(["Integer"], "WindowFunction", [[
  ["hammingWindowTable"],
  ["n"],
  "eyA6biB8CgkJbi53aW5kb3dUYWJsZShoYW1taW5nV2luZG93LzEpCgl9",
  function (_n) {
    return _windowTable_2(_n, _hammingWindow_1);
  },
], [
  ["hannWindowTable"],
  ["n"],
  "eyA6biB8CgkJbi53aW5kb3dUYWJsZShoYW5uV2luZG93LzEpCgl9",
  function (_n) {
    return _windowTable_2(_n, _hannWindow_1);
  },
], [
  ["kaiserWindowTable"],
  ["n", "alpha"],
  "eyA6biA6YWxwaGEgfAoJCW4ud2luZG93VGFibGUgeyA6eCB8CgkJCXgua2Fpc2VyV2luZG93KGFscGhhKQoJCX0KCX0=",
  function (_n, _alpha) {
    return _windowTable_2(_n, function (_x) {
      return _kaiserWindow_2(_x, _alpha);
    });
  },
], [
  ["welchWindowTable"],
  ["n", "alpha"],
  "eyA6biA6YWxwaGEgfAoJCW4ud2luZG93VGFibGUgeyA6eCB8CgkJCXgud2VsY2hXaW5kb3coYWxwaGEpCgkJfQoJfQ==",
  function (_n, _alpha) {
    return _windowTable_2(_n, function (_x) {
      return _welchWindow_2(_x, _alpha);
    });
  },
], [
  ["windowTable"],
  ["n", "f/1"],
  "eyA6biA6Zi8xIHwKCQlJbnRlcnZhbCgtMC41LCAwLjUpLmRpc2NyZXRpemUobiwgZi8xKQoJfQ==",
  function (_n, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _n, _f_1",
    );

    return _discretize_3(_Interval_2(-0.5, 0.5), _n, _f_1);
  },
]]);
