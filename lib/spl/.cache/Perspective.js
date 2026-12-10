_declareMethodList_3(["Float"], "Perspective", [[
  ["glFrustum"],
  ["left", "right", "bottom", "top", "nearVal", "farVal"],
  "eyA6bGVmdCA6cmlnaHQgOmJvdHRvbSA6dG9wIDpuZWFyVmFsIDpmYXJWYWwgfAoJCWxldCB4ID0gKDIgKiBuZWFyVmFsKSAvIChyaWdodCAtIGxlZnQpOwoJCWxldCB5ID0gKDIgKiBuZWFyVmFsKSAvICh0b3AgLSBib3R0b20pOwoJCWxldCBhID0gKHJpZ2h0ICsgbGVmdCkgLyAocmlnaHQgLSBsZWZ0KTsKCQlsZXQgYiA9ICh0b3AgKyBib3R0b20pIC8gKHRvcCAtIGJvdHRvbSk7CgkJbGV0IGMgPSAtKGZhclZhbCArIG5lYXJWYWwpIC8gKGZhclZhbCAtIG5lYXJWYWwpOwoJCWxldCBkID0gLSgyICogZmFyVmFsICogbmVhclZhbCkgLyAoZmFyVmFsIC0gbmVhclZhbCk7CgkJW3ggMCAwIDA7IDAgeSAwIDA7IGEgYiBjIC0xOyBhIDAgZCAwXQoJfQ==",
  sl.annotateFunction(
    function (_left, _right, _bottom, _top, _nearVal, _farVal) {
      /* Statements */
      let _x = _solidus_2(
        _asterisk_2(2n, _nearVal),
        _hyphenMinus_2(_right, _left),
      );
      let _y = _solidus_2(
        _asterisk_2(2n, _nearVal),
        _hyphenMinus_2(_top, _bottom),
      );
      let _a = _solidus_2(
        _plusSign_2(_right, _left),
        _hyphenMinus_2(_right, _left),
      );
      let _b = _solidus_2(
        _plusSign_2(_top, _bottom),
        _hyphenMinus_2(_top, _bottom),
      );
      let _c = _solidus_2(
        _hyphenMinus_1(_plusSign_2(_farVal, _nearVal)),
        _hyphenMinus_2(_farVal, _nearVal),
      );
      let _d = _solidus_2(
        _hyphenMinus_1(_asterisk_2(_asterisk_2(2n, _farVal), _nearVal)),
        _hyphenMinus_2(_farVal, _nearVal),
      );
      return [[_x, 0n, 0n, 0n], [0n, _y, 0n, 0n], [_a, _b, _c, -1n], [
        _a,
        0n,
        _d,
        0n,
      ]];
    },
    ["left", "right", "bottom", "top", "nearVal", "farVal"],
  ),
], [
  ["glOrtho"],
  ["left", "right", "bottom", "top", "nearVal", "farVal"],
  "eyA6bGVmdCA6cmlnaHQgOmJvdHRvbSA6dG9wIDpuZWFyVmFsIDpmYXJWYWwgfAoJCVsKCQkJWzIgLyAocmlnaHQgLSBsZWZ0KSwgMCwgMCwgMF0sCgkJCVswLCAyIC8gKHRvcCAtIGJvdHRvbSksIDAsIDBdLAoJCQlbMCwgMCwgLTIgLyAoZmFyVmFsIC0gbmVhclZhbCksIDBdLAoJCQlbCgkJCQkocmlnaHQgKyBsZWZ0KS5uZWdhdGUgLyAocmlnaHQgLSBsZWZ0KSwKCQkJCSh0b3AgKyBib3R0b20pLm5lZ2F0ZSAvICh0b3AgLSBib3R0b20pLAoJCQkJKGZhclZhbCArIG5lYXJWYWwubmVnYXRlKSAvIChmYXJWYWwgLSBuZWFyVmFsKSwKCQkJCTEKCQkJXQoJCV0KCX0=",
  sl.annotateFunction(
    function (_left, _right, _bottom, _top, _nearVal, _farVal) {
      /* Statements */
      return [
        [_solidus_2(2n, _hyphenMinus_2(_right, _left)), 0n, 0n, 0n],
        [0n, _solidus_2(2n, _hyphenMinus_2(_top, _bottom)), 0n, 0n],
        [0n, 0n, _solidus_2(-2n, _hyphenMinus_2(_farVal, _nearVal)), 0n],
        [
          _solidus_2(
            _negate_1(_plusSign_2(_right, _left)),
            _hyphenMinus_2(_right, _left),
          ),
          _solidus_2(
            _negate_1(_plusSign_2(_top, _bottom)),
            _hyphenMinus_2(_top, _bottom),
          ),
          _solidus_2(
            _plusSign_2(_farVal, _negate_1(_nearVal)),
            _hyphenMinus_2(_farVal, _nearVal),
          ),
          1n,
        ],
      ];
    },
    ["left", "right", "bottom", "top", "nearVal", "farVal"],
  ),
], [
  ["gluPerspective"],
  ["fovy", "aspect", "zNear", "zFar"],
  "eyA6Zm92eSA6YXNwZWN0IDp6TmVhciA6ekZhciB8CgkJbGV0IHltYXggPSB6TmVhciAqIChmb3Z5LnBpIC8gMzYwKS50YW47CgkJbGV0IHltaW4gPSB5bWF4Lm5lZ2F0ZTsKCQlsZXQgeG1pbiA9IHltaW4gKiBhc3BlY3Q7CgkJbGV0IHhtYXggPSB5bWF4ICogYXNwZWN0OwoJCWdsRnJ1c3R1bSh4bWluLCB4bWF4LCB5bWluLCB5bWF4LCB6TmVhciwgekZhcikKCX0=",
  sl.annotateFunction(function (_fovy, _aspect, _zNear, _zFar) {
    /* Statements */
    let _ymax = _asterisk_2(_zNear, _tan_1(_solidus_2(_pi_1(_fovy), 360n)));
    let _ymin = _negate_1(_ymax);
    let _xmin = _asterisk_2(_ymin, _aspect);
    let _xmax = _asterisk_2(_ymax, _aspect);
    return _glFrustum_6(_xmin, _xmax, _ymin, _ymax, _zNear, _zFar);
  }, ["fovy", "aspect", "zNear", "zFar"]),
]]);
_declareMethodList_3(["List"], "Perspective", [[
  ["gluLookAt"],
  ["eye", "center", "up"],
  "eyA6ZXllIDpjZW50ZXIgOnVwIHwKCQlsZXQgeiA9IChleWUgLSBjZW50ZXIpLm5vcm1hbGl6ZTsKCQlsZXQgeCA9IHVwLmNyb3NzKHopOwoJCWxldCB5ID0gei5jcm9zcyh4KTsKCQlsZXQgW3gxLCB4MiwgeDNdID0geC5ub3JtYWxpemU7CgkJbGV0IFt5MSwgeTIsIHkzXSA9IHkubm9ybWFsaXplOwoJCWxldCBbejEsIHoyLCB6M10gPSB6OwoJCWxldCBbdzEsIHcyLCB3M10gPSBleWUubmVnYXRlOwoJCVt4MSB5MSB6MSB3MTsgeDIgeTIgejIgdzI7IHgzIHkzIHozIHczOyAwIDAgMCAxXQoJfQ==",
  sl.annotateFunction(function (_eye, _center, _up) {
    /* Statements */
    let _z = _normalize_1(_hyphenMinus_2(_eye, _center));
    let _x = _cross_2(_up, _z);
    let _y = _cross_2(_z, _x);
    let __SplVar1 = _assertIsOfSize_2(_normalize_1(_x), 3n);
    let _x1 = _at_2(__SplVar1, 1n);
    let _x2 = _at_2(__SplVar1, 2n);
    let _x3 = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_normalize_1(_y), 3n);
    let _y1 = _at_2(__SplVar2, 1n);
    let _y2 = _at_2(__SplVar2, 2n);
    let _y3 = _at_2(__SplVar2, 3n);
    let __SplVar3 = _assertIsOfSize_2(_z, 3n);
    let _z1 = _at_2(__SplVar3, 1n);
    let _z2 = _at_2(__SplVar3, 2n);
    let _z3 = _at_2(__SplVar3, 3n);
    let __SplVar4 = _assertIsOfSize_2(_negate_1(_eye), 3n);
    let _w1 = _at_2(__SplVar4, 1n);
    let _w2 = _at_2(__SplVar4, 2n);
    let _w3 = _at_2(__SplVar4, 3n);
    return [[_x1, _y1, _z1, _w1], [_x2, _y2, _z2, _w2], [_x3, _y3, _z3, _w3], [
      0n,
      0n,
      0n,
      1n,
    ]];
  }, ["eye", "center", "up"]),
]]);
