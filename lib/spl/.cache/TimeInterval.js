/*  Requires: TimeStamp  */

_declareType_6(
  "TimeInterval",
  false,
  "TimeInterval",
  ["@Object", "@Store", "@Equal"],
  ["min", "max"],
  "TimeStamp",
);
_declareMethodList_3(["TimeInterval"], "TimeInterval", [[
  ["absoluteTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZXJ2YWwoCgkJCXNlbGYubWluLmFic29sdXRlVGltZSwKCQkJc2VsZi5tYXguYWJzb2x1dGVUaW1lCgkJKQoJfQ==",
  function (_self) {
    return _Interval_2(
      _absoluteTime_1(_min_1(_self)),
      _absoluteTime_1(_max_1(_self)),
    );
  },
], [
  ["duration"],
  ["self"],
  "eyA6c2VsZiB8CgkJRHVyYXRpb24oCgkJCXNlbGYubWF4LmFic29sdXRlVGltZSAtIHNlbGYubWluLmFic29sdXRlVGltZQoJCSkKCX0=",
  function (_self) {
    return _Duration_1(
      _hyphenMinus_2(
        _absoluteTime_1(_max_1(_self)),
        _absoluteTime_1(_min_1(_self)),
      ),
    );
  },
], [
  ["includes"],
  ["self", "aTimeStamp"],
  "eyA6c2VsZiA6YVRpbWVTdGFtcCB8CgkJYVRpbWVTdGFtcCA+PSBzZWxmLm1pbiAmIHsKCQkJYVRpbWVTdGFtcCA8IHNlbGYubWF4CgkJfQoJfQ==",
  function (_self, _aTimeStamp) {
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_aTimeStamp, _min_1(_self)),
      function () {
        return _lessThanSign_2(_aTimeStamp, _max_1(_self));
      },
    );
  },
], [
  ["minimumMaximum", "minMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubWluLCBzZWxmLm1heF0KCX0=",
  function (_self) {
    return [_min_1(_self), _max_1(_self)];
  },
]]);
_declareMethodList_3(["TimeStamp"], "TimeInterval", [[
  ["TimeInterval"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1RpbWVTdGFtcC5pZiB7CgkJCXVuY2hlY2tlZFRpbWVJbnRlcnZhbChzZWxmLCBvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmlzRHVyYXRpb24uaWYgewoJCQkJVGltZUludGVydmFsKHNlbGYsIHNlbGYgKyBvcGVyYW5kKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ1RpbWVTdGFtcD4+VGltZUludGVydmFsOiBpbnZhbGlkIG9wZXJhbmQnKQoJCQl9CgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isTimeStamp_1(_operand), function () {
      return _uncheckedTimeInterval_2(_self, _operand);
    }, function () {
      return _if_3(_isDuration_1(_operand), function () {
        return _TimeInterval_2(_self, _plusSign_2(_self, _operand));
      }, function () {
        return _error_2(_self, "TimeStamp>>TimeInterval: invalid operand");
      });
    });
  },
]]);
