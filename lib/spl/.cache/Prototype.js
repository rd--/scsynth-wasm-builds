_declareMethodList_3(["Record"], "Prototype", [[
  ["atDelegateTo"],
  ["self", "key", "delegateKey"],
  "eyA6c2VsZiA6a2V5IDpkZWxlZ2F0ZUtleSB8CgkJc2VsZi5hdERlbGVnYXRlVG9JZkFic2VudChrZXksIGRlbGVnYXRlS2V5KSB7CgkJCXNlbGYuZXJyb3IoJ1JlY29yZD4+YXREZWxlZ2F0ZTogdW5rbm93biBrZXknLCBba2V5XSkKCQl9Cgl9",
  function (_self, _key, _delegateKey) {
    return _atDelegateToIfAbsent_4(_self, _key, _delegateKey, function () {
      return _error_3(_self, "Record>>atDelegate: unknown key", [_key]);
    });
  },
], [
  ["atDelegateToIfAbsent"],
  ["self", "key", "delegateKey", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDpkZWxlZ2F0ZUtleSA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuYXRJZkFic2VudChrZXkpIHsKCQkJc2VsZi5pbmNsdWRlc0luZGV4KGRlbGVnYXRlS2V5KS5pZiB7CgkJCQlzZWxmW2RlbGVnYXRlS2V5XS5hdERlbGVnYXRlVG9JZkFic2VudCgKCQkJCQlrZXksCgkJCQkJZGVsZWdhdGVLZXksCgkJCQkJYUZ1bmN0aW9uLzAKCQkJCSkKCQkJfSB7CgkJCQlhRnVuY3Rpb24oKQoJCQl9CgkJfQoJfQ==",
  function (_self, _key, _delegateKey, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _delegateKey, _aFunction_0",
    );

    return _atIfAbsent_3(_self, _key, function () {
      return _if_3(_includesIndex_2(_self, _delegateKey), function () {
        return _atDelegateToIfAbsent_4(
          _at_2(_self, _delegateKey),
          _key,
          _delegateKey,
          _aFunction_0,
        );
      }, function () {
        return _aFunction_0();
      });
    });
  },
], [
  ["messageSend"],
  ["self", "selector", "delegateKey", "argumentsList"],
  "eyA6c2VsZiA6c2VsZWN0b3IgOmRlbGVnYXRlS2V5IDphcmd1bWVudHNMaXN0IHwKCQlsZXQgYW5zd2VyID0gc2VsZi5hdERlbGVnYXRlVG8oc2VsZWN0b3IsIGRlbGVnYXRlS2V5KTsKCQlhbnN3ZXIuaXNGdW5jdGlvbi5pZiB7CgkJCWFuc3dlci5hcHBseUxpc3QoW3NlbGZdICsrIGFyZ3VtZW50c0xpc3QpCgkJfSB7CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self, _selector, _delegateKey, _argumentsList) {
    let _answer = _atDelegateTo_3(_self, _selector, _delegateKey);
    return _if_3(_isFunction_1(_answer), function () {
      return _applyList_2(
        _answer,
        _plusSignPlusSign_2([_self], _argumentsList),
      );
    }, function () {
      return _answer;
    });
  },
], [
  ["putDelegateTo"],
  ["self", "key", "value", "delegateKey"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSA6ZGVsZWdhdGVLZXkgfAoJCXNlbGYucHV0RGVsZWdhdGVUb0lmQWJzZW50KGtleSwgdmFsdWUsIGRlbGVnYXRlS2V5KSB7CgkJCXNlbGYucHV0IShrZXksIHZhbHVlKQoJCX0KCX0=",
  function (_self, _key, _value, _delegateKey) {
    return _putDelegateToIfAbsent_5(
      _self,
      _key,
      _value,
      _delegateKey,
      function () {
        return _putInPlace_3(_self, _key, _value);
      },
    );
  },
], [
  ["putDelegateToIfAbsent"],
  ["self", "key", "value", "delegateKey", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSA6ZGVsZWdhdGVLZXkgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLmluY2x1ZGVzSW5kZXgoa2V5KS5pZiB7CgkJCXNlbGYucHV0IShrZXksIHZhbHVlKQoJCX0gewoJCQlzZWxmLmF0SWZBYnNlbnQoa2V5KSB7CgkJCQlzZWxmLmluY2x1ZGVzSW5kZXgoZGVsZWdhdGVLZXkpLmlmIHsKCQkJCQlzZWxmW2RlbGVnYXRlS2V5XS5wdXREZWxlZ2F0ZVRvSWZBYnNlbnQoCgkJCQkJCWtleSwKCQkJCQkJdmFsdWUsCgkJCQkJCWRlbGVnYXRlS2V5LAoJCQkJCQlhRnVuY3Rpb24vMAoJCQkJCSkKCQkJCX0gewoJCQkJCWFGdW5jdGlvbigpCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _key, _value, _delegateKey, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _value, _delegateKey, _aFunction_0",
    );

    return _if_3(_includesIndex_2(_self, _key), function () {
      return _putInPlace_3(_self, _key, _value);
    }, function () {
      return _atIfAbsent_3(_self, _key, function () {
        return _if_3(_includesIndex_2(_self, _delegateKey), function () {
          return _putDelegateToIfAbsent_5(
            _at_2(_self, _delegateKey),
            _key,
            _value,
            _delegateKey,
            _aFunction_0,
          );
        }, function () {
          return _aFunction_0();
        });
      });
    });
  },
]]);
