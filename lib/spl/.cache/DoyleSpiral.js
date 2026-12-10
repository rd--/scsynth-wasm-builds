_declareMethodList_3(["Integer", "@SmallInteger"], "DoyleSpiral", [[
  ["doyleSpiral"],
  ["p", "q", "l"],
  "eyA6cCA6cSA6bCB8CgkJbGV0IFthLCBiLCByXSA9IGRveWxlU3BpcmFsUGFyYW1ldGVycyhwLCBxKTsKCQlsZXQgeiA9IGE7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvRG8ocSkgeyA6aSB8CgkJCWFuc3dlci5hZGRBbGwhKAoJCQkJZG95bGVTcGlyYWxBcm0ociwgeiwgYSwgbCkKCQkJKTsKCQkJeiA6PSB6ICogYgoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_p, _q, _l) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_doyleSpiralParameters_2(_p, _q), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _r = _at_2(__SplVar1, 3n);
    let _z = _a;
    let _answer = [];
    _toDo_3(
      1n,
      _q,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _addAllInPlace_2(_answer, _doyleSpiralArm_4(_r, _z, _a, _l));
        return _z = _asterisk_2(_z, _b);
      }, ["i"]),
    );
    return _answer;
  }, ["p", "q", "l"]),
], [
  ["doyleSpiralParameters"],
  ["p", "q"],
  "eyA6cCBGbG9hdCA6cSBGbG9hdCB8CgkJdW5jaGVja2VkRG95bGVTcGlyYWxQYXJhbWV0ZXJzKHAsIHEpCgl9",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    _p = _Float_1(_p);
    _q = _Float_1(_q);
    return _uncheckedDoyleSpiralParameters_2(_p, _q);
  }, ["p", "q"]),
]]);
_declareMethodList_3(["Float"], "DoyleSpiral", [[
  ["doyleSpiralArm"],
  ["r", "z", "delta", "limit"],
  "eyA6ciA6eiA6ZGVsdGEgOmxpbWl0IHwKCQlsZXQgcmVjaXBEZWx0YSA9IDEuMCAvIGRlbHRhOwoJCWxldCBtb2REZWx0YSA9IGRlbHRhLmFiczsKCQlsZXQgbW9kUmVjaXBEZWx0YSA9IDEuMCAvIG1vZERlbHRhOwoJCWxldCBbbWluRCwgbWF4RF0gPSBsaW1pdDsKCQlsZXQgcSA9IHo7CgkJbGV0IG1vZFEgPSBxLmFiczsKCQlsZXQgYW5zd2VyID0gW107CgkJewoJCQltb2RRIDwgbWF4RAoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyLmFkZCEoCgkJCQlDaXJjbGUocS5yZWFsSW1hZ2luYXJ5LCBtb2RRICogcikKCQkJKTsKCQkJcSA6PSBxICogZGVsdGE7CgkJCW1vZFEgOj0gbW9kUSAqIG1vZERlbHRhCgkJfTsKCQlxIDo9IHogKiByZWNpcERlbHRhOwoJCW1vZFEgOj0gcS5hYnM7CgkJewoJCQltb2RRID4gbWluRAoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyLmFkZCEoCgkJCQlDaXJjbGUocS5yZWFsSW1hZ2luYXJ5LCBtb2RRICogcikKCQkJKTsKCQkJcSA6PSBxICogcmVjaXBEZWx0YTsKCQkJbW9kUSA6PSBtb2RRICogbW9kUmVjaXBEZWx0YQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_r, _z, _delta, _limit) {
    /* Statements */
    let _recipDelta = _solidus_2(1.0, _delta);
    let _modDelta = _abs_1(_delta);
    let _modRecipDelta = _solidus_2(1.0, _modDelta);
    let __SplVar2 = _assertIsOfSize_2(_limit, 2n);
    let _minD = _at_2(__SplVar2, 1n);
    let _maxD = _at_2(__SplVar2, 2n);
    let _q = _z;
    let _modQ = _abs_1(_q);
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_modQ, _maxD);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(
          _answer,
          _Circle_2(_realImaginary_1(_q), _asterisk_2(_modQ, _r)),
        );
        _q = _asterisk_2(_q, _delta);
        return _modQ = _asterisk_2(_modQ, _modDelta);
      }, []),
    );
    _q = _asterisk_2(_z, _recipDelta);
    _modQ = _abs_1(_q);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_modQ, _minD);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(
          _answer,
          _Circle_2(_realImaginary_1(_q), _asterisk_2(_modQ, _r)),
        );
        _q = _asterisk_2(_q, _recipDelta);
        return _modQ = _asterisk_2(_modQ, _modRecipDelta);
      }, []),
    );
    return _answer;
  }, ["r", "z", "delta", "limit"]),
], [
  ["uncheckedDoyleSpiralParameters"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpc3QuZ2l0aHViLmNvbS9yb2JpbmhvdXN0b24vNjA5Njk1MCAqLwoJCWxldCBwID0gX3A7CgkJbGV0IHEgPSBfcTsKCQlsZXQgcG93ID0gTWF0aC5wb3c7CgkJbGV0IHNpbiA9IE1hdGguc2luOwoJCWxldCBjb3MgPSBNYXRoLmNvczsKCQlsZXQgcGkgPSBNYXRoLlBJOwoJCWxldCBfZCA9IGZ1bmN0aW9uKHosdCwgcCxxKSB7CgkJCWxldCB3ID0gcG93KHosIHAvcSk7CgkJCWxldCBzID0ocCp0ICsgMipwaSkvcTsKCQkJcmV0dXJuICgKCQkJCXBvdyggeipjb3ModCkgLSB3KmNvcyhzKSwgMiApCgkJCQkrIHBvdyggeipzaW4odCkgLSB3KnNpbihzKSwgMiApCgkJCSk7CgkJfTsKCQlsZXQgZGR6X2QgPSBmdW5jdGlvbih6LHQsIHAscSkgewoJCQlsZXQgdyA9IHBvdyh6LCBwL3EpOwoJCQlsZXQgcyA9IChwKnQgKyAyKnBpKS9xOwoJCQlsZXQgZGR6X3cgPSAocC9xKSpwb3coeiwgKHAtcSkvcSk7CgkJCXJldHVybiAoCgkJCQkyKih3KmNvcyhzKSAtIHoqY29zKHQpKSooZGR6X3cqY29zKHMpIC0gY29zKHQpKQoJCQkJKyAyKih3KnNpbihzKSAtIHoqc2luKHQpKSooZGR6X3cqc2luKHMpIC0gc2luKHQpKQoJCQkpOwoJCX07CgkJbGV0IGRkdF9kID0gZnVuY3Rpb24oeix0LCBwLHEpIHsKCQkJbGV0IHcgPSBwb3coeiwgcC9xKTsKCQkJbGV0IHMgPSAocCp0ICsgMipwaSkvcTsKCQkJbGV0IGRkc190ID0gKHAvcSk7CgkJCXJldHVybiAoCgkJCQkyKiggeipjb3ModCkgLSB3KmNvcyhzKSApKiggLXoqc2luKHQpICsgdypzaW4ocykqZGRzX3QgKQoJCQkJKyAyKiggeipzaW4odCkgLSB3KnNpbihzKSApKiggeipjb3ModCkgLSB3KmNvcyhzKSpkZHNfdCApCgkJCSk7CgkJfTsKCQlsZXQgX3MgPSBmdW5jdGlvbih6LF90LCBwLHEpIHsKCQkJcmV0dXJuIHBvdyh6ICsgcG93KHosIHAvcSksIDIpOwoJCX07CgkJbGV0IGRkel9zID0gZnVuY3Rpb24oeixfdCwgcCxxKSB7CgkJCWxldCB3ID0gcG93KHosIHAvcSk7CgkJCWxldCBkZHpfdyA9IChwL3EpKnBvdyh6LCAocC1xKS9xKTsKCQkJcmV0dXJuIDIqKHcreikqKGRkel93KzEpOwoJCX07CgkJbGV0IF9yID0gZnVuY3Rpb24oeix0LCBwLHEpIHsKCQkJcmV0dXJuIF9kKHosdCxwLHEpIC8gX3Moeix0LHAscSk7CgkJfTsKCQlsZXQgZGR6X3IgPSBmdW5jdGlvbih6LHQsIHAscSkgewoJCQlyZXR1cm4gKAoJCQkJZGR6X2Qoeix0LHAscSkgKiBfcyh6LHQscCxxKQoJCQkJLSBfZCh6LHQscCxxKSAqIGRkel9zKHosdCxwLHEpCgkJCSkgLyBwb3coIF9zKHosdCxwLHEpLCAyICk7CgkJfTsKCQlsZXQgZGR0X3IgPSBmdW5jdGlvbih6LHQsIHAscSkgewoJCQlyZXR1cm4gKAoJCQkJZGR0X2Qoeix0LHAscSkgKiBfcyh6LHQscCxxKQoJCQkpIC8gcG93KCBfcyh6LHQscCxxKSwgMiApOwoJCX07CgkJbGV0IGVwc2lsb24gPSAxZS0xMDsKCQlsZXQgX2YgPSBmdW5jdGlvbih6LCB0KSB7CgkJCXJldHVybiBfcih6LHQsMCwxKSAtIF9yKHosdCxwLHEpOwoJCX07CgkJbGV0IGRkel9mID0gZnVuY3Rpb24oeiwgdCkgewoJCQlyZXR1cm4gZGR6X3Ioeix0LDAsMSkgLSBkZHpfcih6LHQscCxxKTsKCQl9OwoJCWxldCBkZHRfZiA9IGZ1bmN0aW9uKHosIHQpIHsKCQkJcmV0dXJuIGRkdF9yKHosdCwwLDEpIC0gZGR0X3Ioeix0LHAscSk7CgkJfTsKCQlsZXQgX2cgPSAgZnVuY3Rpb24oeiwgdCkgewoJCQlyZXR1cm4gX3Ioeix0LDAsMSkgLSBfcihwb3coeiwgcC9xKSwgKHAqdCArIDIqcGkpL3EsIDAsMSk7CgkJfTsKCQlsZXQgZGR6X2cgPSBmdW5jdGlvbih6LCB0KSB7CgkJCXJldHVybiBkZHpfcih6LHQsMCwxKSAtIGRkel9yKHBvdyh6LCBwL3EpLCAocCp0ICsgMipwaSkvcSwgMCwxKSAqIChwL3EpKnBvdyh6LCAocC1xKS9xKTsKCQl9OwoJCWxldCBkZHRfZyA9IGZ1bmN0aW9uKHosIHQpIHsKCQkJcmV0dXJuIGRkdF9yKHosdCwwLDEpIC0gZGR0X3IocG93KHosIHAvcSksIChwKnQgKyAyKnBpKS9xLCAwLDEpICogKHAvcSk7CgkJfTsKCQlsZXQgZmluZF9yb290ID0gZnVuY3Rpb24oeiwgdCkgewoJCQlmb3IoOzspIHsKCQkJCWxldCB2X2YgPSBfZih6LCB0KTsKCQkJCWxldCB2X2cgPSBfZyh6LCB0KTsKCQkJCWlmICgtZXBzaWxvbiA8IHZfZiAmJiB2X2YgPCBlcHNpbG9uICYmIC1lcHNpbG9uIDwgdl9nICYmIHZfZyA8IGVwc2lsb24pIHsKCQkJCQlyZXR1cm4ge29rOiB0cnVlLCB6OiB6LCB0OiB0LCByOiBNYXRoLnNxcnQoX3Ioeix0LDAsMSkpfTsKCQkJCX0KCQkJCWxldCBhID0gZGR6X2Yoeix0KTsKCQkJCWxldCBiID0gZGR0X2Yoeix0KTsKCQkJCWxldCBjID0gZGR6X2coeix0KTsKCQkJCWxldCBkID0gZGR0X2coeix0KTsKCQkJCWxldCBkZXQgPSBhKmQtYipjOwoJCQkJaWYgKC1lcHNpbG9uIDwgZGV0ICYmIGRldCA8IGVwc2lsb24pIHsKCQkJCQlyZXR1cm4ge29rOiBmYWxzZX07CgkJCQl9CgkJCQl6IC09IChkKnZfZiAtIGIqdl9nKS9kZXQ7CgkJCQl0IC09IChhKnZfZyAtIGMqdl9mKS9kZXQ7CgkJCQlpZiAoeiA8IGVwc2lsb24pIHsKCQkJCQlyZXR1cm4ge29rOiBmYWxzZX07CgkJCQl9CgkJCX0KCQl9OwoJCWxldCByb290ID0gZmluZF9yb290KDIsIDApOwoJCWlmICghcm9vdC5vaykgewoJCQl0aHJvdyAiRmFpbGVkIHRvIGZpbmQgcm9vdCBmb3IgcD0iICsgcCArICIsIHE9IiArIHE7CgkJfQoJCWxldCBhID0gW3Jvb3QueiAqIGNvcyhyb290LnQpLCByb290LnogKiBzaW4ocm9vdC50KSBdOwoJCWxldCBjb3Jvb3QgPSB7ejogcG93KHJvb3QueiwgcC9xKSwgdDogKHAqcm9vdC50KzIqcGkpL3F9OwoJCWxldCBiID0gW2Nvcm9vdC56ICogY29zKGNvcm9vdC50KSwgY29yb290LnogKiBzaW4oY29yb290LnQpIF07CgkJcmV0dXJuIFtfQ29tcGxleF8xKGEpLCBfQ29tcGxleF8xKGIpLCByb290LnJdOwoJCT4KCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Primitive */
    let p = _p;
    let q = _q;
    let pow = Math.pow;
    let sin = Math.sin;
    let cos = Math.cos;
    let pi = Math.PI;
    let _d = function (z, t, p, q) {
      let w = pow(z, p / q);
      let s = (p * t + 2 * pi) / q;
      return (
        pow(z * cos(t) - w * cos(s), 2) +
        pow(z * sin(t) - w * sin(s), 2)
      );
    };
    let ddz_d = function (z, t, p, q) {
      let w = pow(z, p / q);
      let s = (p * t + 2 * pi) / q;
      let ddz_w = (p / q) * pow(z, (p - q) / q);
      return (
        2 * (w * cos(s) - z * cos(t)) * (ddz_w * cos(s) - cos(t)) +
        2 * (w * sin(s) - z * sin(t)) * (ddz_w * sin(s) - sin(t))
      );
    };
    let ddt_d = function (z, t, p, q) {
      let w = pow(z, p / q);
      let s = (p * t + 2 * pi) / q;
      let dds_t = p / q;
      return (
        2 * (z * cos(t) - w * cos(s)) * (-z * sin(t) + w * sin(s) * dds_t) +
        2 * (z * sin(t) - w * sin(s)) * (z * cos(t) - w * cos(s) * dds_t)
      );
    };
    let _s = function (z, _t, p, q) {
      return pow(z + pow(z, p / q), 2);
    };
    let ddz_s = function (z, _t, p, q) {
      let w = pow(z, p / q);
      let ddz_w = (p / q) * pow(z, (p - q) / q);
      return 2 * (w + z) * (ddz_w + 1);
    };
    let _r = function (z, t, p, q) {
      return _d(z, t, p, q) / _s(z, t, p, q);
    };
    let ddz_r = function (z, t, p, q) {
      return (
        ddz_d(z, t, p, q) * _s(z, t, p, q) -
        _d(z, t, p, q) * ddz_s(z, t, p, q)
      ) / pow(_s(z, t, p, q), 2);
    };
    let ddt_r = function (z, t, p, q) {
      return (
        ddt_d(z, t, p, q) * _s(z, t, p, q)
      ) / pow(_s(z, t, p, q), 2);
    };
    let epsilon = 1e-10;
    let _f = function (z, t) {
      return _r(z, t, 0, 1) - _r(z, t, p, q);
    };
    let ddz_f = function (z, t) {
      return ddz_r(z, t, 0, 1) - ddz_r(z, t, p, q);
    };
    let ddt_f = function (z, t) {
      return ddt_r(z, t, 0, 1) - ddt_r(z, t, p, q);
    };
    let _g = function (z, t) {
      return _r(z, t, 0, 1) - _r(pow(z, p / q), (p * t + 2 * pi) / q, 0, 1);
    };
    let ddz_g = function (z, t) {
      return ddz_r(z, t, 0, 1) -
        ddz_r(pow(z, p / q), (p * t + 2 * pi) / q, 0, 1) * (p / q) *
          pow(z, (p - q) / q);
    };
    let ddt_g = function (z, t) {
      return ddt_r(z, t, 0, 1) -
        ddt_r(pow(z, p / q), (p * t + 2 * pi) / q, 0, 1) * (p / q);
    };
    let find_root = function (z, t) {
      for (;;) {
        let v_f = _f(z, t);
        let v_g = _g(z, t);
        if (
          -epsilon < v_f && v_f < epsilon && -epsilon < v_g && v_g < epsilon
        ) {
          return { ok: true, z: z, t: t, r: Math.sqrt(_r(z, t, 0, 1)) };
        }
        let a = ddz_f(z, t);
        let b = ddt_f(z, t);
        let c = ddz_g(z, t);
        let d = ddt_g(z, t);
        let det = a * d - b * c;
        if (-epsilon < det && det < epsilon) {
          return { ok: false };
        }
        z -= (d * v_f - b * v_g) / det;
        t -= (a * v_g - c * v_f) / det;
        if (z < epsilon) {
          return { ok: false };
        }
      }
    };
    let root = find_root(2, 0);
    if (!root.ok) {
      throw "Failed to find root for p=" + p + ", q=" + q;
    }
    let a = [root.z * cos(root.t), root.z * sin(root.t)];
    let coroot = { z: pow(root.z, p / q), t: (p * root.t + 2 * pi) / q };
    let b = [coroot.z * cos(coroot.t), coroot.z * sin(coroot.t)];
    return [_Complex_1(a), _Complex_1(b), root.r];
  }, ["p", "q"]),
]]);
