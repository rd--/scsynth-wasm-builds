_declareMethodList_3(["@RandomNumberGenerator"], "ReciprocalDistribution", [[
  ["reciprocalDistribution"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJYSA6PSBhLmxvZzsKCQliIDo9IGIubG9nOwoJCShzZWxmLm5leHRSYW5kb21GbG9hdCAqIChiIC0gYSkgKyBhKS5leHAKCX0=",
  function (_self, _a, _b) {
    _a = _log_1(_a);
    _b = _log_1(_b);
    return _exp_1(
      _plusSign_2(
        _asterisk_2(_nextRandomFloat_1(_self), _hyphenMinus_2(_b, _a)),
        _a,
      ),
    );
  },
]]);
_declareType_6(
  "ReciprocalDistribution",
  false,
  "ReciprocalDistribution",
  ["@Object"],
  ["a", "b"],
  null,
);
_declareMethodList_3(["ReciprocalDistribution"], "ReciprocalDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJbGV0IHogPSAoYiAvIGEpLmxvZzsKCQl7IDp4IHwKCQkJKHggPCBhKS5pZiB7CgkJCQkwCgkJCX0gewoJCQkJKHggPiBiKS5pZiB7CgkJCQkJMQoJCQkJfSB7CgkJCQkJKHggLyBhKS5sb2cgLyB6CgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self) {
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    let _z = _log_1(_solidus_2(_b, _a));
    return function (_x) {
      return _if_3(_lessThanSign_2(_x, _a), function () {
        return 0n;
      }, function () {
        return _if_3(_greaterThanSign_2(_x, _b), function () {
          return 1n;
        }, function () {
          return _solidus_2(_log_1(_solidus_2(_x, _a)), _z);
        });
      });
    };
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJbGV0IHogPSAoYiAvIGEpLmxvZzsKCQl7IDp4IHwKCQkJeC5pc0JldHdlZW4oYSwgYikuaWYgewoJCQkJMSAvICh4ICogeikKCQkJfSB7CgkJCQkwCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    let _z = _log_1(_solidus_2(_b, _a));
    return function (_x) {
      return _if_3(_isBetween_3(_x, _a, _b), function () {
        return _solidus_2(1n, _asterisk_2(_x, _z));
      }, function () {
        return 0n;
      });
    };
  },
], [
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCWxldCBhID0gc2VsZi5hLmxvZzsKCQlsZXQgYiA9IHNlbGYuYi5sb2c7CgkJewoJCQkoci5uZXh0UmFuZG9tRmxvYXQgKiAoYiAtIGEpICsgYSkuZXhwCgkJfSAhIHNoYXBlCgl9",
  function (_self, _r, _shape) {
    let _a = _log_1(_a_1(_self));
    let _b = _log_1(_b_1(_self));
    return _exclamationMark_2(function () {
      return _exp_1(
        _plusSign_2(
          _asterisk_2(_nextRandomFloat_1(_r), _hyphenMinus_2(_b, _a)),
          _a,
        ),
      );
    }, _shape);
  },
]]);
_declareMethodList_3(["Float"], "ReciprocalDistribution", [[
  ["ReciprocalDistribution"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbmV3UmVjaXByb2NhbERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhLCBiKQoJfQ==",
  function (_a, _b) {
    return _initializeSlots_3(_newReciprocalDistribution_0(), _a, _b);
  },
]]);
