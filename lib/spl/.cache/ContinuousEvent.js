_declareType_6("ContinuousEvent", false, "ContinuousEvent", ["@Object"], [
  "signalList",
], "List");
_declareMethodList_3(["ContinuousEvent"], "ContinuousEvent", [[
  ["List", "continuousEventToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0LmNvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_signalList_1(_self));
  }, ["self"]),
], [
  ["i"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzVdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 5n);
  }, ["self"]),
], [
  ["j"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzZdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 6n);
  }, ["self"]),
], [
  ["k"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 7n);
  }, ["self"]),
], [
  ["p"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzhdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 8n);
  }, ["self"]),
], [
  ["w"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzFdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 1n);
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzJdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 2n);
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzNdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 3n);
  }, ["self"]),
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYWxMaXN0WzRdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_signalList_1(_self), 4n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc09mU2l6ZSg4KTsKCQl1bmNoZWNrZWRDb250aW51b3VzRXZlbnQoc2VsZi5rcikgLyogY29udHJvbCByYXRlPyAqLwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsOfSize_2(_self, 8n);
    return _uncheckedContinuousEvent_1(_kr_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  [],
  "ewoJCUNvbnRpbnVvdXNFdmVudFswIDAgMCAwIDAgMCAwIDBdCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _ContinuousEvent_1([0n, 0n, 0n, 0n, 0n, 0n, 0n, 0n]);
  }, []),
]]);
_declareMethodList_3(["Record"], "ContinuousEvent", [[
  ["ContinuousEvent"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29udGludW91c0V2ZW50WwoJCQlzZWxmLmF0SWZBYnNlbnQoJ3cnKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCd4JykgeyAwIH0sCgkJCXNlbGYuYXRJZkFic2VudCgneScpIHsgMCB9LAoJCQlzZWxmLmF0SWZBYnNlbnQoJ3onKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCdpJykgeyAwIH0sCgkJCXNlbGYuYXRJZkFic2VudCgnaicpIHsgMCB9LAoJCQlzZWxmLmF0SWZBYnNlbnQoJ2snKSB7IDAgfSwKCQkJc2VsZi5hdElmQWJzZW50KCdwJykgeyAwIH0KCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ContinuousEvent_1([
      _atIfAbsent_3(
        _self,
        "w",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "x",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "y",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "z",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "i",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "j",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "k",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
      _atIfAbsent_3(
        _self,
        "p",
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      ),
    ]);
  }, ["self"]),
], [
  ["voicer"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubXVsdGlwbGVDaGFubmVsRXhwYW5kLmNvbGxlY3QgeyA6eCB8CgkJCWFGdW5jdGlvbihDb250aW51b3VzRXZlbnQoeCkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _collect_2(
      _multipleChannelExpand_1(_self),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _aFunction_1(_ContinuousEvent_1(_x));
      }, ["x"]),
    );
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ContinuousEvent", [[
  ["voicer"],
  ["part", "voice", "voiceFunction/1"],
  "eyA6cGFydCA6dm9pY2UgOnZvaWNlRnVuY3Rpb24vMSB8CgkJMUwudG9Db2xsZWN0KHZvaWNlKSB7IDplYWNoIHwKCQkJbGV0IGJ1cyA9IHBhcnQudm9pY2VyVm9pY2VBZGRyZXNzKGVhY2gpOwoJCQl2b2ljZUZ1bmN0aW9uKAoJCQkJQ29udGludW91c0V2ZW50KAoJCQkJCWNvbnRyb2xJbig4TCwgYnVzKQoJCQkJKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_part, _voice, _voiceFunction_1) {
    sl.splArityCheck(
      _voiceFunction_1,
      1,
      "Function definition: _part, _voice, _voiceFunction_1",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _voice,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _bus = _voicerVoiceAddress_2(_part, _each);
        return _voiceFunction_1(_ContinuousEvent_1(_controlIn_2(8n, _bus)));
      }, ["each"]),
    );
  }, ["part", "voice", "voiceFunction/1"]),
], [
  ["voicerVoiceAddress"],
  ["part", "voice"],
  "eyA6cGFydCA6dm9pY2UgfAoJCWxldCBhZGRyWmVybyA9IDEzMDAwTDsKCQlsZXQgbWF4RXZlbnRQYXJhbSA9IDEwTDsKCQlsZXQgbWF4Vm9pY2VzID0gMjRMOwoJCWFkZHJaZXJvICsgKHBhcnQgLSAxTCAqIG1heFZvaWNlcyAqIG1heEV2ZW50UGFyYW0pICsgKHZvaWNlIC0gMUwgKiBtYXhFdmVudFBhcmFtKQoJfQ==",
  sl.annotateFunction(function (_part, _voice) {
    /* Statements */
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
  }, ["part", "voice"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ContinuousEvent", [[
  ["voiceWriter"],
  ["part", "numVoices", "voiceFunction/0"],
  "eyA6cGFydCA6bnVtVm9pY2VzIDp2b2ljZUZ1bmN0aW9uLzAgfAoJCTFMLnRvQ29sbGVjdChudW1Wb2ljZXMpIHsgOnZvaWNlIHwKCQkJY29udHJvbE91dCgKCQkJCXBhcnQudm9pY2VyVm9pY2VBZGRyZXNzKHZvaWNlKSwKCQkJCUNvbnRpbnVvdXNFdmVudCgKCQkJCQl2b2ljZUZ1bmN0aW9uKCkKCQkJCSkuTGlzdAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_part, _numVoices, _voiceFunction_0) {
    sl.splArityCheck(
      _voiceFunction_0,
      0,
      "Function definition: _part, _numVoices, _voiceFunction_0",
    ); /* Statements */
    return _toCollect_3(
      1n,
      _numVoices,
      sl.annotateFunction(function (_voice) {
        /* Statements */
        return _controlOut_2(
          _voicerVoiceAddress_2(_part, _voice),
          _List_1(_ContinuousEvent_1(_voiceFunction_0())),
        );
      }, ["voice"]),
    );
  }, ["part", "numVoices", "voiceFunction/0"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger", "List"], "ContinuousEvent", [[
  ["keyDown"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlEb3duKF92b2ljZU51bWJlcik7PgoJfQ==",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyDown(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["keyPitch"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlQaXRjaChfdm9pY2VOdW1iZXIpOz4KCX0=",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPitch(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["keyPressure"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlQcmVzc3VyZShfdm9pY2VOdW1iZXIpOz4KCX0=",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyPressure(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["keyTimbre"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlUaW1icmUoX3ZvaWNlTnVtYmVyKTs+Cgl9",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyTimbre(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["keyVelocity"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LZXlWZWxvY2l0eShfdm9pY2VOdW1iZXIpOz4KCX0=",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.KeyVelocity(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penAngle"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5BbmdsZShfdm9pY2VOdW1iZXIpOz4KCX0=",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenAngle(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penDown"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5Eb3duKF92b2ljZU51bWJlcik7PgoJfQ==",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenDown(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penRadius"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5SYWRpdXMoX3ZvaWNlTnVtYmVyKTs+Cgl9",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenRadius(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penX"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5YKF92b2ljZU51bWJlcik7PgoJfQ==",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenX(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penY"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5ZKF92b2ljZU51bWJlcik7PgoJfQ==",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenY(_voiceNumber);
  }, ["voiceNumber"]),
], [
  ["penZ"],
  ["voiceNumber"],
  "eyA6dm9pY2VOdW1iZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QZW5aKF92b2ljZU51bWJlcik7PgoJfQ==",
  sl.annotateFunction(function (_voiceNumber) {
    /* Primitive */
    return sc.PenZ(_voiceNumber);
  }, ["voiceNumber"]),
]]);
