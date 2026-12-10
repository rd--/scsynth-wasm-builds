_declareMethodList_3(["Void"], "MandelbrotBenchmark", [[
  ["MandelbrotBenchmark"],
  [],
  "ewoJCUJlbmNobWFyaygKCQkJJ01hbmRlbGJyb3QnLAoJCQlNYXAoCgkJCQlbCgkJCQkJMSAtPiAxMjgsCgkJCQkJNTAwIC0+IDE5MSwKCQkJCQk3NTAgLT4gNTAKCQkJCV0KCQkJKQoJCSkgeyA6c2l6ZSB8CgkJCWxldCBzdW0gPSAwOwoJCQlsZXQgYnl0ZUFjYyA9IDA7CgkJCWxldCBiaXROdW0gPSAwOwoJCQlsZXQgeSA9IDA7CgkJCXsKCQkJCXkgPCBzaXplCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWxldCBjaSA9ICgyICogeSAvIHNpemUpIC0gMTsKCQkJCWxldCB4ID0gMDsKCQkJCXsKCQkJCQl4IDwgc2l6ZQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWxldCB6cnpyID0gMDsKCQkJCQlsZXQgenIgPSAwOwoJCQkJCWxldCB6aXppID0gMDsKCQkJCQlsZXQgemkgPSAwOwoJCQkJCWxldCBjciA9ICgyICogeCAvIHNpemUpIC0gMS41OwoJCQkJCWxldCB6ID0gMDsKCQkJCQlsZXQgbm90RG9uZSA9IHRydWU7CgkJCQkJbGV0IGVzY2FwZSA9IDA7CgkJCQkJewoJCQkJCQlub3REb25lICYgewoJCQkJCQkJeiA8IDUwCgkJCQkJCX0KCQkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJCXpyIDo9IHpyenIgLSB6aXppICsgY3I7CgkJCQkJCXppIDo9IDIgKiB6ciAqIHppICsgY2k7CgkJCQkJCXpyenIgOj0genIgKiB6cjsKCQkJCQkJeml6aSA6PSB6aSAqIHppOwoJCQkJCQkoenJ6ciArIHppemkgPiA0KS5pZlRydWUgewoJCQkJCQkJbm90RG9uZSA6PSBmYWxzZTsKCQkJCQkJCWVzY2FwZSA6PSAxCgkJCQkJCX07CgkJCQkJCXogOj0geiArIDEKCQkJCQl9OwoJCQkJCWJ5dGVBY2MgOj0gKGJ5dGVBY2MgPDwgMSkgKyBlc2NhcGU7CgkJCQkJYml0TnVtIDo9IGJpdE51bSArIDE7CgkJCQkJKGJpdE51bSA9IDgpLmlmIHsKCQkJCQkJc3VtIDo9IHN1bS5iaXRYb3IoYnl0ZUFjYyk7CgkJCQkJCWJ5dGVBY2MgOj0gMDsKCQkJCQkJYml0TnVtIDo9IDAKCQkJCQl9IHsKCQkJCQkJKHggPSAoc2l6ZSAtIDEpKS5pZlRydWUgewoJCQkJCQkJYnl0ZUFjYyA6PSBieXRlQWNjIDw8ICg4IC0gYml0TnVtKTsKCQkJCQkJCXN1bSA6PSBzdW0uYml0WG9yKGJ5dGVBY2MpOwoJCQkJCQkJYnl0ZUFjYyA6PSAwOwoJCQkJCQkJYml0TnVtIDo9IDAKCQkJCQkJfQoJCQkJCX07CgkJCQkJeCA6PSB4ICsgMQoJCQkJfTsKCQkJCXkgOj0geSArIDEKCQkJfTsKCQkJc3VtCgkJfQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _Benchmark_3(
      "Mandelbrot",
      _Map_1([
        _hyphenMinusGreaterThanSign_2(1n, 128n),
        _hyphenMinusGreaterThanSign_2(500n, 191n),
        _hyphenMinusGreaterThanSign_2(750n, 50n),
      ]),
      sl.annotateFunction(function (_size) {
        /* Statements */
        let _sum = 0n;
        let _byteAcc = 0n;
        let _bitNum = 0n;
        let _y = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_y, _size);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _ci = _hyphenMinus_2(
              _solidus_2(_asterisk_2(2n, _y), _size),
              1n,
            );
            let _x = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_x, _size);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _zrzr = 0n;
                let _zr = 0n;
                let _zizi = 0n;
                let _zi = 0n;
                let _cr = _hyphenMinus_2(
                  _solidus_2(_asterisk_2(2n, _x), _size),
                  1.5,
                );
                let _z = 0n;
                let _notDone = true;
                let _escape = 0n;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ampersand_2(
                      _notDone,
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_z, 50n);
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _zr = _plusSign_2(_hyphenMinus_2(_zrzr, _zizi), _cr);
                    _zi = _plusSign_2(
                      _asterisk_2(_asterisk_2(2n, _zr), _zi),
                      _ci,
                    );
                    _zrzr = _asterisk_2(_zr, _zr);
                    _zizi = _asterisk_2(_zi, _zi);
                    _ifTrue_2(
                      _greaterThanSign_2(_plusSign_2(_zrzr, _zizi), 4n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        _notDone = false;
                        return _escape = 1n;
                      }, []),
                    );
                    return _z = _plusSign_2(_z, 1n);
                  }, []),
                );
                _byteAcc = _plusSign_2(
                  _lessThanSignLessThanSign_2(_byteAcc, 1n),
                  _escape,
                );
                _bitNum = _plusSign_2(_bitNum, 1n);
                _if_3(
                  _equalsSign_2(_bitNum, 8n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _sum = _bitXor_2(_sum, _byteAcc);
                    _byteAcc = 0n;
                    return _bitNum = 0n;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ifTrue_2(
                      _equalsSign_2(_x, _hyphenMinus_2(_size, 1n)),
                      sl.annotateFunction(function () {
                        /* Statements */
                        _byteAcc = _lessThanSignLessThanSign_2(
                          _byteAcc,
                          _hyphenMinus_2(8n, _bitNum),
                        );
                        _sum = _bitXor_2(_sum, _byteAcc);
                        _byteAcc = 0n;
                        return _bitNum = 0n;
                      }, []),
                    );
                  }, []),
                );
                return _x = _plusSign_2(_x, 1n);
              }, []),
            );
            return _y = _plusSign_2(_y, 1n);
          }, []),
        );
        return _sum;
      }, ["size"]),
    );
  }, []),
]]);
