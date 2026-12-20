_declareType_6("ContinuousEvent", false, "ContinuousEvent", ["@Object"], [
  "signalList",
], "List");
_declareMethodList_3(["ContinuousEvent"], "ContinuousEvent", [[
  ["List", "continuousEventToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0LmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_signalList_1(_self));
  },
], [
  ["i"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzVdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 5n);
  },
], [
  ["j"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzZdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 6n);
  },
], [
  ["k"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzddCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 7n);
  },
], [
  ["p"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzhdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 8n);
  },
], [
  ["w"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzFdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 1n);
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzJdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 2n);
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzNdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 3n);
  },
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzRdCgl9",
  function (_self) {
    return _at_2(_signalList_1(_self), 4n);
  },
]]);
_declareMethodList_3(["List"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc09mU2l6ZSg4KTsKCQl1bmNoZWNrZWRDb250aW51b3VzRXZlbnQoc2VsZi5rcikgLyogY29udHJvbCByYXRlPyAqLwoJfQ==",
  function (_self) {
    _assertIsOfSize_2(_self, 8n);
    return _uncheckedContinuousEvent_1(_kr_1(_self));
  },
]]);
_declareMethodList_3(["Void"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  [],
  "ewoJCUNvbnRpbnVvdXNFdmVudFswIDAgMCAwIDAgMCAwIDBdCgl9",
  function () {
    return _ContinuousEvent_1([0n, 0n, 0n, 0n, 0n, 0n, 0n, 0n]);
  },
]]);
_declareMethodList_3(["Record"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29udGludW91c0V2ZW50WwoJCQlzZWxmLmF0SWZBYnNlbnQoJ3cnKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCd4JykgeyAwIH0sCgkJCXNlbGYuYXRJZkFic2VudCgneScpIHsgMCB9LAoJCQlzZWxmLmF0SWZBYnNlbnQoJ3onKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCdpJykgeyAwIH0sCgkJCXNlbGYuYXRJZkFic2VudCgnaicpIHsgMCB9LAoJCQlzZWxmLmF0SWZBYnNlbnQoJ2snKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCdwJykgeyAwIH0KCQldCgl9",
  function (_self) {
    return _ContinuousEvent_1([
      _atIfAbsent_3(_self, "w", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "x", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "y", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "z", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "i", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "j", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "k", function () {
        return 0n;
      }),
      _atIfAbsent_3(_self, "p", function () {
        return 0n;
      }),
    ]);
  },
], [
  ["voicer"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubXVsdGlwbGVDaGFubmVsRXhwYW5kLmNvbGxlY3QgeyA6eCB8CgkJCWFGdW5jdGlvbihDb250aW51b3VzRXZlbnQoeCkpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _collect_2(_multipleChannelExpand_1(_self), function (_x) {
      return _aFunction_1(_ContinuousEvent_1(_x));
    });
  },
]]);
_declareMethodList_3(["Integer"], "ContinuousEvent", [[
  ["voicer"],
  ["part", "voice", "voiceFunction/1"],
  "eyA6cGFydCA6dm9pY2UgOnZvaWNlRnVuY3Rpb24vMSB8CgkJMUwudG9Db2xsZWN0KHZvaWNlKSB7IDplYWNoIHwKCQkJbGV0IGJ1cyA9IHBhcnQudm9pY2VyVm9pY2VBZGRyZXNzKGVhY2gpOwoJCQl2b2ljZUZ1bmN0aW9uKAoJCQkJQ29udGludW91c0V2ZW50KAoJCQkJCWNvbnRyb2xJbig4TCwgYnVzKQoJCQkJKQoJCQkpCgkJfQoJfQ==",
  function (_part, _voice, _voiceFunction_1) {
    sl.splArityCheck(
      _voiceFunction_1,
      1,
      "Function definition: _part, _voice, _voiceFunction_1",
    );

    return _toCollect_3(1n, _voice, function (_each) {
      let _bus = _voicerVoiceAddress_2(_part, _each);
      return _voiceFunction_1(_ContinuousEvent_1(_controlIn_2(8n, _bus)));
    });
  },
], [
  ["voicerVoiceAddress"],
  ["part", "voice"],
  "eyA6cGFydCA6dm9pY2UgfAoJCWxldCBhZGRyWmVybyA9IDEzMDAwTDsKCQlsZXQgbWF4RXZlbnRQYXJhbSA9IDEwTDsKCQlsZXQgbWF4Vm9pY2VzID0gMjRMOwoJCWFkZHJaZXJvICsgKHBhcnQgLSAxTCAqIG1heFZvaWNlcyAqIG1heEV2ZW50UGFyYW0pICsgKHZvaWNlIC0gMUwgKiBtYXhFdmVudFBhcmFtKQoJfQ==",
  function (_part, _voice) {
    let _addrZero = 13000n;
    let _maxEventParam = 10n;
    let _maxVoices = 24n;
    return _plusSign_2(
      _plusSign_2(
        _addrZero,
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_part, 1n), _maxVoices),
          _maxEventParam,
        ),
      ),
      _asterisk_2(_hyphenMinus_2(_voice, 1n), _maxEventParam),
    );
  },
]]);
_declareMethodList_3(["Integer"], "ContinuousEvent", [[
  ["voiceWriter"],
  ["part", "numVoices", "voiceFunction/0"],
  "eyA6cGFydCA6bnVtVm9pY2VzIDp2b2ljZUZ1bmN0aW9uLzAgfAoJCTFMLnRvQ29sbGVjdChudW1Wb2ljZXMpIHsgOnZvaWNlIHwKCQkJY29udHJvbE91dCgKCQkJCXBhcnQudm9pY2VyVm9pY2VBZGRyZXNzKHZvaWNlKSwKCQkJCUNvbnRpbnVvdXNFdmVudCgKCQkJCQl2b2ljZUZ1bmN0aW9uKCkKCQkJCSkuTGlzdAoJCQkpCgkJfQoJfQ==",
  function (_part, _numVoices, _voiceFunction_0) {
    sl.splArityCheck(
      _voiceFunction_0,
      0,
      "Function definition: _part, _numVoices, _voiceFunction_0",
    );

    return _toCollect_3(1n, _numVoices, function (_voice) {
      return _controlOut_2(
        _voicerVoiceAddress_2(_part, _voice),
        _List_1(_ContinuousEvent_1(_voiceFunction_0())),
      );
    });
  },
]]);
_declareMethodList_3(["Integer", "List"], "ContinuousEvent", [[
  ["keyDown"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlEb3duKF92b2ljZU51bWJlcik7PgoJfQ==",
  function (_voiceNumber) {
    return sc.KeyDown(_voiceNumber);
  },
], [
  ["keyPitch"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlQaXRjaChfdm9pY2VOdW1iZXIpOz4KCX0=",
  function (_voiceNumber) {
    return sc.KeyPitch(_voiceNumber);
  },
], [
  ["keyPressure"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlQcmVzc3VyZShfdm9pY2VOdW1iZXIpOz4KCX0=",
  function (_voiceNumber) {
    return sc.KeyPressure(_voiceNumber);
  },
], [
  ["keyTimbre"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlUaW1icmUoX3ZvaWNlTnVtYmVyKTs+Cgl9",
  function (_voiceNumber) {
    return sc.KeyTimbre(_voiceNumber);
  },
], [
  ["keyVelocity"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlWZWxvY2l0eShfdm9pY2VOdW1iZXIpOz4KCX0=",
  function (_voiceNumber) {
    return sc.KeyVelocity(_voiceNumber);
  },
], [
  ["penAngle"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5BbmdsZShfdm9pY2VOdW1iZXIpOz4KCX0=",
  function (_voiceNumber) {
    return sc.PenAngle(_voiceNumber);
  },
], [
  ["penDown"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5Eb3duKF92b2ljZU51bWJlcik7PgoJfQ==",
  function (_voiceNumber) {
    return sc.PenDown(_voiceNumber);
  },
], [
  ["penRadius"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5SYWRpdXMoX3ZvaWNlTnVtYmVyKTs+Cgl9",
  function (_voiceNumber) {
    return sc.PenRadius(_voiceNumber);
  },
], [
  ["penX"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5YKF92b2ljZU51bWJlcik7PgoJfQ==",
  function (_voiceNumber) {
    return sc.PenX(_voiceNumber);
  },
], [
  ["penY"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5ZKF92b2ljZU51bWJlcik7PgoJfQ==",
  function (_voiceNumber) {
    return sc.PenY(_voiceNumber);
  },
], [
  ["penZ"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5aKF92b2ljZU51bWJlcik7PgoJfQ==",
  function (_voiceNumber) {
    return sc.PenZ(_voiceNumber);
  },
]]);
