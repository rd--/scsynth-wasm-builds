/*  Requires: Benchmark Float Void  */

_declareType_6("Body", false, "NBodyBenchmark", ["@Object"], [
  "x",
  "y",
  "z",
  "vx",
  "vy",
  "vz",
  "mass",
], "Float");
_declareMethodList_3(["Body"], "NBodyBenchmark", [[
  ["offsetMomentumXyz"],
  ["self", "px", "py", "pz"],
  "eyA6c2VsZiA6cHggOnB5IDpweiB8CgkJbGV0IHNvbGFyTWFzcyA9IDQuMC5waS5waTsKCQlzZWxmLnZ4IDo9IDAuMCAtIChweCAvIHNvbGFyTWFzcyk7CgkJc2VsZi52eSA6PSAwLjAgLSAocHkgLyBzb2xhck1hc3MpOwoJCXNlbGYudnogOj0gMC4wIC0gKHB6IC8gc29sYXJNYXNzKQoJfQ==",
  sl.annotateFunction(function (_self, _px, _py, _pz) {
    /* Statements */
    let _solarMass = _pi_1(_pi_1(4.0));
    _vxMutateInPlace_2(_self, _hyphenMinus_2(0.0, _solidus_2(_px, _solarMass)));
    _vyMutateInPlace_2(_self, _hyphenMinus_2(0.0, _solidus_2(_py, _solarMass)));
    return _vzMutateInPlace_2(
      _self,
      _hyphenMinus_2(0.0, _solidus_2(_pz, _solarMass)),
    );
  }, ["self", "px", "py", "pz"]),
]]);
_declareMethodList_3(["Float"], "NBodyBenchmark", [[
  ["Body"],
  ["x", "y", "z", "vx", "vy", "vz", "mass"],
  "eyA6eCA6eSA6eiA6dnggOnZ5IDp2eiA6bWFzcyB8CgkJbGV0IGRheXNQZXJZZWFyID0gMzY1LjI0OwoJCWxldCBzb2xhck1hc3MgPSA0LjAucGkucGk7CgkJdW5jaGVja2VkQm9keSgKCQkJeCwgeSwgeiwKCQkJdnggKiBkYXlzUGVyWWVhciwgdnkgKiBkYXlzUGVyWWVhciwgdnogKiBkYXlzUGVyWWVhciwKCQkJbWFzcyAqIHNvbGFyTWFzcwoJCSkKCX0=",
  sl.annotateFunction(function (_x, _y, _z, _vx, _vy, _vz, _mass) {
    /* Statements */
    let _daysPerYear = 365.24;
    let _solarMass = _pi_1(_pi_1(4.0));
    return _uncheckedBody_7(
      _x,
      _y,
      _z,
      _asterisk_2(_vx, _daysPerYear),
      _asterisk_2(_vy, _daysPerYear),
      _asterisk_2(_vz, _daysPerYear),
      _asterisk_2(_mass, _solarMass),
    );
  }, ["x", "y", "z", "vx", "vy", "vz", "mass"]),
]]);
_declareMethodList_3(["Void"], "NBodyBenchmark", [[
  ["Jupiter"],
  [],
  "ewoJCUJvZHkoCgkJCTQuODQxNDMxNDQyNDY0NzIxLAoJCQktMS4xNjAzMjAwNDQwMjc0Mjg0LAoJCQktMC4xMDM2MjIwNDQ0NzExMjMxMSwKCQkJMC4wMDE2NjAwNzY2NDI3NDQwMzcsCgkJCTAuMDA3Njk5MDExMTg0MTk3NDA0LAoJCQktMC4wMDAwNjkwNDYwMDE2OTcyMDYzLAoJCQkwLjAwMDk1NDc5MTkzODQyNDMyNjYKCQkpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _Body_7(
      4.841431442464721,
      -1.1603200440274284,
      -0.10362204447112311,
      0.001660076642744037,
      0.007699011184197404,
      -0.0000690460016972063,
      0.0009547919384243266,
    );
  }, []),
], [
  ["Neptune"],
  [],
  "ewoJCUJvZHkoCgkJCTE1LjM3OTY5NzExNDg1MDkxNywKCQkJLTI1LjkxOTMxNDYwOTk4Nzk2NCwKCQkJMC4xNzkyNTg3NzI5NTAzNzExOCwKCQkJMC4wMDI2ODA2Nzc3MjQ5MDM4OTMyLAoJCQkwLjAwMTYyODI0MTcwMDM4MjQyMywKCQkJLTAuMDAwMDk1MTU5MjI1NDUxOTcxNTksCgkJCTAuMDAwMDUxNTEzODkwMjA0NjYxMTQ1CgkJKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _Body_7(
      15.379697114850917,
      -25.919314609987964,
      0.17925877295037118,
      0.0026806777249038932,
      0.001628241700382423,
      -0.00009515922545197159,
      0.000051513890204661145,
    );
  }, []),
], [
  ["Saturn"],
  [],
  "ewoJCUJvZHkoCgkJCTguMzQzMzY2NzE4MjQ0NTgsCgkJCTQuMTI0Nzk4NTY0MTI0MzA1LAoJCQktMC40MDM1MjM0MTcxMTQzMjE0LAoJCQktMC4wMDI3Njc0MjUxMDcyNjg2MjQsCgkJCTAuMDA0OTk4NTI4MDEyMzQ5MTcyLAoJCQkwLjAwMDAyMzA0MTcyOTc1NzM3NjM5MywKCQkJMC4wMDAyODU4ODU5ODA2NjYxMzA4CgkJKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _Body_7(
      8.34336671824458,
      4.124798564124305,
      -0.4035234171143214,
      -0.002767425107268624,
      0.004998528012349172,
      0.000023041729757376393,
      0.0002858859806661308,
    );
  }, []),
], [
  ["Sun"],
  [],
  "ewoJCUJvZHkoMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjAsIDAuMCwgMS4wKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _Body_7(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0);
  }, []),
], [
  ["Uranus"],
  [],
  "ewoJCUJvZHkoCgkJCTEyLjg5NDM2OTU2MjEzOTEzMSwKCQkJLTE1LjExMTE1MTQwMTY5ODYzMSwKCQkJLTAuMjIzMzA3NTc4ODkyNjU1NzMsCgkJCTAuMDAyOTY0NjAxMzc1NjQ3NjE2LAoJCQkwLjAwMjM3ODQ3MTczOTU5NDgwOTUsCgkJCS0wLjAwMDAyOTY1ODk1Njg1NDAyMzc1NiwKCQkJMC4wMDAwNDM2NjI0NDA0MzM1MTU2MwoJCSkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _Body_7(
      12.894369562139131,
      -15.111151401698631,
      -0.22330757889265573,
      0.002964601375647616,
      0.0023784717395948095,
      -0.000029658956854023756,
      0.00004366244043351563,
    );
  }, []),
]]);
_declareType_6(
  "NBodySystem",
  false,
  "NBodyBenchmark",
  ["@Object"],
  ["bodies"],
  null,
);
_declareMethodList_3(["NBodySystem"], "NBodyBenchmark", [[
  ["advance"],
  ["self", "dt"],
  "eyA6c2VsZiA6ZHQgfAoJCTFMLnRvRG8oc2VsZi5ib2RpZXMuc2l6ZSkgeyA6aSB8CgkJCWxldCBpQm9keSA9IHNlbGYuYm9kaWVzW2ldOwoJCQkoaSArIDFMKS50b0RvKHNlbGYuYm9kaWVzLnNpemUpIHsgOmogfAoJCQkJbGV0IGpCb2R5ID0gc2VsZi5ib2RpZXNbal07CgkJCQlsZXQgZHggPSBpQm9keS54IC0gakJvZHkueDsKCQkJCWxldCBkeSA9IGlCb2R5LnkgLSBqQm9keS55OwoJCQkJbGV0IGR6ID0gaUJvZHkueiAtIGpCb2R5Lno7CgkJCQlsZXQgZFNxdWFyZWQgPSAoZHggKiBkeCkgKyAoZHkgKiBkeSkgKyAoZHogKiBkeik7CgkJCQlsZXQgZGlzdGFuY2UgPSBkU3F1YXJlZC5zcXJ0OwoJCQkJbGV0IG1hZyA9IGR0IC8gKGRTcXVhcmVkICogZGlzdGFuY2UpOwoJCQkJaUJvZHkudnggOj0gaUJvZHkudnggLSAoZHggKiBqQm9keS5tYXNzICogbWFnKTsKCQkJCWlCb2R5LnZ5IDo9IGlCb2R5LnZ5IC0gKGR5ICogakJvZHkubWFzcyAqIG1hZyk7CgkJCQlpQm9keS52eiA6PSBpQm9keS52eiAtIChkeiAqIGpCb2R5Lm1hc3MgKiBtYWcpOwoJCQkJakJvZHkudnggOj0gakJvZHkudnggKyAoZHggKiBpQm9keS5tYXNzICogbWFnKTsKCQkJCWpCb2R5LnZ5IDo9IGpCb2R5LnZ5ICsgKGR5ICogaUJvZHkubWFzcyAqIG1hZyk7CgkJCQlqQm9keS52eiA6PSBqQm9keS52eCArIChkeiAqIGlCb2R5Lm1hc3MgKiBtYWcpCgkJCX0KCQl9OwoJCXNlbGYuYm9kaWVzLmRvIHsgOmJvZHkgfAoJCQlib2R5LnggOj0gYm9keS54ICsgKGR0ICogYm9keS52eCk7CgkJCWJvZHkueSA6PSBib2R5LnkgKyAoZHQgKiBib2R5LnZ5KTsKCQkJYm9keS56IDo9IGJvZHkueiArIChkdCAqIGJvZHkudnopCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _dt) {
    /* Statements */
    _toDo_3(
      1n,
      _size_1(_bodies_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _iBody = _at_2(_bodies_1(_self), _i);
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _size_1(_bodies_1(_self)),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _jBody = _at_2(_bodies_1(_self), _j);
            let _dx = _hyphenMinus_2(_x_1(_iBody), _x_1(_jBody));
            let _dy = _hyphenMinus_2(_y_1(_iBody), _y_1(_jBody));
            let _dz = _hyphenMinus_2(_z_1(_iBody), _z_1(_jBody));
            let _dSquared = _plusSign_2(
              _plusSign_2(_asterisk_2(_dx, _dx), _asterisk_2(_dy, _dy)),
              _asterisk_2(_dz, _dz),
            );
            let _distance = _sqrt_1(_dSquared);
            let _mag = _solidus_2(_dt, _asterisk_2(_dSquared, _distance));
            _vxMutateInPlace_2(
              _iBody,
              _hyphenMinus_2(
                _vx_1(_iBody),
                _asterisk_2(_asterisk_2(_dx, _mass_1(_jBody)), _mag),
              ),
            );
            _vyMutateInPlace_2(
              _iBody,
              _hyphenMinus_2(
                _vy_1(_iBody),
                _asterisk_2(_asterisk_2(_dy, _mass_1(_jBody)), _mag),
              ),
            );
            _vzMutateInPlace_2(
              _iBody,
              _hyphenMinus_2(
                _vz_1(_iBody),
                _asterisk_2(_asterisk_2(_dz, _mass_1(_jBody)), _mag),
              ),
            );
            _vxMutateInPlace_2(
              _jBody,
              _plusSign_2(
                _vx_1(_jBody),
                _asterisk_2(_asterisk_2(_dx, _mass_1(_iBody)), _mag),
              ),
            );
            _vyMutateInPlace_2(
              _jBody,
              _plusSign_2(
                _vy_1(_jBody),
                _asterisk_2(_asterisk_2(_dy, _mass_1(_iBody)), _mag),
              ),
            );
            return _vzMutateInPlace_2(
              _jBody,
              _plusSign_2(
                _vx_1(_jBody),
                _asterisk_2(_asterisk_2(_dz, _mass_1(_iBody)), _mag),
              ),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _do_2(
      _bodies_1(_self),
      sl.annotateFunction(function (_body) {
        /* Statements */
        _xMutateInPlace_2(
          _body,
          _plusSign_2(_x_1(_body), _asterisk_2(_dt, _vx_1(_body))),
        );
        _yMutateInPlace_2(
          _body,
          _plusSign_2(_y_1(_body), _asterisk_2(_dt, _vy_1(_body))),
        );
        return _zMutateInPlace_2(
          _body,
          _plusSign_2(_z_1(_body), _asterisk_2(_dt, _vz_1(_body))),
        );
      }, ["body"]),
    );
  }, ["self", "dt"]),
], [
  ["energy"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGUgPSAwLjA7CgkJMUwudG9EbyhzZWxmLmJvZGllcy5zaXplKSB7IDppIHwKCQkJbGV0IGlCb2R5ID0gc2VsZi5ib2RpZXNbaV07CgkJCWUgOj0gZSArICgKCQkJCTAuNSAqCgkJCQlpQm9keS5tYXNzICoKCQkJCSgKCQkJCQkoaUJvZHkudnggKiBpQm9keS52eCkgKwoJCQkJCShpQm9keS52eSAqIGlCb2R5LnZ5KSArCgkJCQkJKGlCb2R5LnZ6ICogaUJvZHkudnopCgkJCQkpCgkJCSk7CgkJCShpICsgMUwpLnRvRG8oc2VsZi5ib2RpZXMuc2l6ZSkgeyA6aiB8CgkJCQlsZXQgakJvZHkgPSBzZWxmLmJvZGllc1tqXTsKCQkJCWxldCBkeCA9IGlCb2R5LnggLSBqQm9keS54OwoJCQkJbGV0IGR5ID0gaUJvZHkueSAtIGpCb2R5Lnk7CgkJCQlsZXQgZHogPSBpQm9keS56IC0gakJvZHkuejsKCQkJCWxldCBkaXN0YW5jZSA9ICgoZHggKiBkeCkgKyAoZHkgKiBkeSkgKyAoZHogKiBkeikpLnNxcnQ7CgkJCQllIDo9IGUgLSAoKGlCb2R5Lm1hc3MgKiBqQm9keS5tYXNzKSAvIGRpc3RhbmNlKQoJCQl9CgkJfTsKCQllCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _e = 0.0;
    _toDo_3(
      1n,
      _size_1(_bodies_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _iBody = _at_2(_bodies_1(_self), _i);
        _e = _plusSign_2(
          _e,
          _asterisk_2(
            _asterisk_2(0.5, _mass_1(_iBody)),
            _plusSign_2(
              _plusSign_2(
                _asterisk_2(_vx_1(_iBody), _vx_1(_iBody)),
                _asterisk_2(_vy_1(_iBody), _vy_1(_iBody)),
              ),
              _asterisk_2(_vz_1(_iBody), _vz_1(_iBody)),
            ),
          ),
        );
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _size_1(_bodies_1(_self)),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _jBody = _at_2(_bodies_1(_self), _j);
            let _dx = _hyphenMinus_2(_x_1(_iBody), _x_1(_jBody));
            let _dy = _hyphenMinus_2(_y_1(_iBody), _y_1(_jBody));
            let _dz = _hyphenMinus_2(_z_1(_iBody), _z_1(_jBody));
            let _distance = _sqrt_1(
              _plusSign_2(
                _plusSign_2(_asterisk_2(_dx, _dx), _asterisk_2(_dy, _dy)),
                _asterisk_2(_dz, _dz),
              ),
            );
            return _e = _hyphenMinus_2(
              _e,
              _solidus_2(
                _asterisk_2(_mass_1(_iBody), _mass_1(_jBody)),
                _distance,
              ),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _e;
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "NBodyBenchmark", [[
  ["NBodyBenchmark"],
  [],
  "ewoJCUJlbmNobWFyaygKCQkJJ05Cb2R5JywKCQkJTWFwWwoJCQkJMUwgLTAuMTY5MDc0OTU0MDI1MDY3NDU7CgkJCQkyNTAwMDBMIC0wLjE2OTA4NTk4ODk5MDkzMDgKCQkJXQoJCSkgeyA6aXRlcmF0aW9ucyB8CgkJCWxldCBzeXN0ZW0gPSBOQm9keVN5c3RlbSgpOwoJCQlpdGVyYXRpb25zLnRpbWVzUmVwZWF0IHsKCQkJCXN5c3RlbS5hZHZhbmNlKDAuMDEpCgkJCX07CgkJCXN5c3RlbS5lbmVyZ3kKCQl9Cgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _Benchmark_3(
      "NBody",
      _Map_1([[1n, -0.16907495402506745], [250000n, -0.1690859889909308]]),
      sl.annotateFunction(function (_iterations) {
        /* Statements */
        let _system = _NBodySystem_0();
        _timesRepeat_2(
          _iterations,
          sl.annotateFunction(function () {
            /* Statements */
            return _advance_2(_system, 0.01);
          }, []),
        );
        return _energy_1(_system);
      }, ["iterations"]),
    );
  }, []),
], [
  ["NBodySystem"],
  [],
  "ewoJCWxldCBweCA9IDAuMDsKCQlsZXQgcHkgPSAwLjA7CgkJbGV0IHB6ID0gMC4wOwoJCWxldCBib2RpZXMgPSBbU3VuKCksIEp1cGl0ZXIoKSwgU2F0dXJuKCksIFVyYW51cygpLCBOZXB0dW5lKCldOwoJCWJvZGllcy5kbyB7IDpiIHwKCQkJcHggOj0gcHggKyAoYi52eCAqIGIubWFzcyk7CgkJCXB5IDo9IHB5ICsgKGIudnkgKiBiLm1hc3MpOwoJCQlweiA6PSBweiArIChiLnZ6ICogYi5tYXNzKQoJCX07CgkJYm9kaWVzWzFdLm9mZnNldE1vbWVudHVtWHl6KHB4LCBweSwgcHopOwoJCW5ld05Cb2R5U3lzdGVtKCkuaW5pdGlhbGl6ZVNsb3RzKGJvZGllcykKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    let _px = 0.0;
    let _py = 0.0;
    let _pz = 0.0;
    let _bodies = [
      _Sun_0(),
      _Jupiter_0(),
      _Saturn_0(),
      _Uranus_0(),
      _Neptune_0(),
    ];
    _do_2(
      _bodies,
      sl.annotateFunction(function (_b) {
        /* Statements */
        _px = _plusSign_2(_px, _asterisk_2(_vx_1(_b), _mass_1(_b)));
        _py = _plusSign_2(_py, _asterisk_2(_vy_1(_b), _mass_1(_b)));
        return _pz = _plusSign_2(_pz, _asterisk_2(_vz_1(_b), _mass_1(_b)));
      }, ["b"]),
    );
    _offsetMomentumXyz_4(_at_2(_bodies, 1n), _px, _py, _pz);
    return _initializeSlots_2(_newNBodySystem_0(), _bodies);
  }, []),
]]);
