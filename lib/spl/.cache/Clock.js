/*  Requires: PriorityQueue  */

_declareType_6("Clock", false, "Clock", ["@Object"], [
  "priorityQueue",
  "nextEntryTime",
  "existingDelay",
], "PriorityQueue");
_declareMethodList_3(["Clock"], "Clock", [[
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbml0aWFsaXplU2xvdHMoUHJpb3JpdHlRdWV1ZSgpLCBuaWwsIG5pbCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_4(_self, _PriorityQueue_0(), null, null);
  }, ["self"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmlvcml0eVF1ZXVlLnJlbW92ZUFsbEFuZFNocmluayE7CgkJc2VsZi5leGlzdGluZ0RlbGF5LmlmTm90TmlsIHsKCQkJc2VsZi5leGlzdGluZ0RlbGF5LmNhbmNlbAoJCX07CgkJc2VsZi5uZXh0RW50cnlUaW1lIDo9IG5pbDsKCQlzZWxmLmV4aXN0aW5nRGVsYXkgOj0gbmlsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _removeAllAndShrinkInPlace_1(_priorityQueue_1(_self));
    _ifNotNil_2(
      _existingDelay_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _cancel_1(_existingDelay_1(_self));
      }, []),
    );
    _nextEntryTimeMutateInPlace_2(_self, null);
    return _existingDelayMutateInPlace_2(_self, null);
  }, ["self"]),
], [
  ["scheduleFunction"],
  ["self", "deltaTime", "aFunction/1"],
  "eyA6c2VsZiA6ZGVsdGFUaW1lIDphRnVuY3Rpb24vMSB8CgkJbGV0IGN1cnJlbnRUaW1lID0gc3lzdGVtLnNlc3Npb25UaW1lOwoJCWxldCBzY2hlZHVsZWRUaW1lID0gY3VycmVudFRpbWUgKyBkZWx0YVRpbWU7CgkJbGV0IHdha2V1cFRpbWUgPSBzZWxmLm5leHRFbnRyeVRpbWU7CgkJc2VsZi5wcmlvcml0eVF1ZXVlLnB1c2hXaXRoUHJpb3JpdHkhKGFGdW5jdGlvbi8xLCBzY2hlZHVsZWRUaW1lKTsKCQkoCgkJCXdha2V1cFRpbWUgPSBuaWwgfCB7CgkJCQlzY2hlZHVsZWRUaW1lIDwgd2FrZXVwVGltZQoJCQl9CgkJKS5pZlRydWUgewoJCQlzZWxmLm5leHRFbnRyeVRpbWUgOj0gc2NoZWR1bGVkVGltZTsKCQkJc2VsZi5leGlzdGluZ0RlbGF5LmlmTm90TmlsIHsKCQkJCXNlbGYuZXhpc3RpbmdEZWxheS5jYW5jZWwKCQkJfTsKCQkJc2VsZi5leGlzdGluZ0RlbGF5IDo9IHsKCQkJCXNlbGYud2FrZXVwKHNjaGVkdWxlZFRpbWUpCgkJCX0uc2NoZWR1bGVBZnRlcihkZWx0YVRpbWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _deltaTime, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _deltaTime, _aFunction_1",
    ); /* Statements */
    let _currentTime = _sessionTime_1(_system);
    let _scheduledTime = _plusSign_2(_currentTime, _deltaTime);
    let _wakeupTime = _nextEntryTime_1(_self);
    _pushWithPriorityInPlace_3(
      _priorityQueue_1(_self),
      _aFunction_1,
      _scheduledTime,
    );
    return _ifTrue_2(
      _verticalLine_2(
        _equalsSign_2(_wakeupTime, null),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_scheduledTime, _wakeupTime);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        _nextEntryTimeMutateInPlace_2(_self, _scheduledTime);
        _ifNotNil_2(
          _existingDelay_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _cancel_1(_existingDelay_1(_self));
          }, []),
        );
        return _existingDelayMutateInPlace_2(
          _self,
          _scheduleAfter_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _wakeup_2(_self, _scheduledTime);
            }, []),
            _deltaTime,
          ),
        );
      }, []),
    );
  }, ["self", "deltaTime", "aFunction/1"]),
], [
  ["scheduleFunctionInjecting"],
  ["self", "deltaTime", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6ZGVsdGFUaW1lIDphbk9iamVjdCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc2NoZWR1bGVGdW5jdGlvbihkZWx0YVRpbWUpIHsgOmN1cnJlbnRUaW1lIHwKCQkJbGV0IHJlcGx5ID0gYUZ1bmN0aW9uKGN1cnJlbnRUaW1lLCBhbk9iamVjdCk7CgkJCXJlcGx5LmlmTm90TmlsIHsKCQkJCXNlbGYuc2NoZWR1bGVGdW5jdGlvbkluamVjdGluZyhyZXBseVsxXSwgcmVwbHlbMl0sIGFGdW5jdGlvbi8yKQoJCQl9OwoJCQluaWwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _deltaTime, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _deltaTime, _anObject, _aFunction_2",
    ); /* Statements */
    return _scheduleFunction_3(
      _self,
      _deltaTime,
      sl.annotateFunction(function (_currentTime) {
        /* Statements */
        let _reply = _aFunction_2(_currentTime, _anObject);
        _ifNotNil_2(
          _reply,
          sl.annotateFunction(function () {
            /* Statements */
            return _scheduleFunctionInjecting_4(
              _self,
              _at_2(_reply, 1n),
              _at_2(_reply, 2n),
              _aFunction_2,
            );
          }, []),
        );
        return null;
      }, ["currentTime"]),
    );
  }, ["self", "deltaTime", "anObject", "aFunction/2"]),
], [
  ["wakeup"],
  ["self", "scheduledTime"],
  "eyA6c2VsZiA6c2NoZWR1bGVkVGltZSB8CgkJbGV0IGN1cnJlbnRUaW1lID0gc3lzdGVtLnNlc3Npb25UaW1lOwoJCWxldCBxdWV1ZSA9IHNlbGYucHJpb3JpdHlRdWV1ZTsKCQlsZXQgZnJvbnRPZlF1ZXVlVGltZSA9IHNlbGYubmV4dEVudHJ5VGltZTsKCQl7CgkJCWZyb250T2ZRdWV1ZVRpbWUgIT0gbmlsICYgewoJCQkJZnJvbnRPZlF1ZXVlVGltZSA8PSBjdXJyZW50VGltZQoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlsZXQgYWN0aXZpdHlGdW5jdGlvbi8xID0gcXVldWUucG9wITsKCQkJbGV0IHJlc2NoZWR1bGVBZnRlciA9IGFjdGl2aXR5RnVuY3Rpb24oc2NoZWR1bGVkVGltZSk7CgkJCXJlc2NoZWR1bGVBZnRlci5pZk5vdE5pbCB7CgkJCQlzZWxmLnByaW9yaXR5UXVldWUucHVzaFdpdGhQcmlvcml0eSEoCgkJCQkJYWN0aXZpdHlGdW5jdGlvbi8xLAoJCQkJCXNjaGVkdWxlZFRpbWUgKyByZXNjaGVkdWxlQWZ0ZXIKCQkJCSkKCQkJfTsKCQkJZnJvbnRPZlF1ZXVlVGltZSA6PSBxdWV1ZS5wZWVrUHJpb3JpdHkKCQl9OwoJCXNlbGYubmV4dEVudHJ5VGltZSA6PSBmcm9udE9mUXVldWVUaW1lOwoJCWZyb250T2ZRdWV1ZVRpbWUuaWZOb3ROaWwgewoJCQlzZWxmLmV4aXN0aW5nRGVsYXkuaWZOb3ROaWwgewoJCQkJc2VsZi5leGlzdGluZ0RlbGF5LmNhbmNlbAoJCQl9OwoJCQlzZWxmLmV4aXN0aW5nRGVsYXkgOj0gewoJCQkJc2VsZi53YWtldXAoZnJvbnRPZlF1ZXVlVGltZSkKCQkJfS5zY2hlZHVsZUFmdGVyKGZyb250T2ZRdWV1ZVRpbWUgLSBjdXJyZW50VGltZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _scheduledTime) {
    /* Statements */
    let _currentTime = _sessionTime_1(_system);
    let _queue = _priorityQueue_1(_self);
    let _frontOfQueueTime = _nextEntryTime_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _exclamationMarkEqualsSign_2(_frontOfQueueTime, null),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_frontOfQueueTime, _currentTime);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _activityFunction_1 = _popInPlace_1(_queue);
        sl.splArityCheck(
          _activityFunction_1,
          1,
          "Initializer: _activityFunction_1",
        );
        let _rescheduleAfter = _activityFunction_1(_scheduledTime);
        _ifNotNil_2(
          _rescheduleAfter,
          sl.annotateFunction(function () {
            /* Statements */
            return _pushWithPriorityInPlace_3(
              _priorityQueue_1(_self),
              _activityFunction_1,
              _plusSign_2(_scheduledTime, _rescheduleAfter),
            );
          }, []),
        );
        return _frontOfQueueTime = _peekPriority_1(_queue);
      }, []),
    );
    _nextEntryTimeMutateInPlace_2(_self, _frontOfQueueTime);
    return _ifNotNil_2(
      _frontOfQueueTime,
      sl.annotateFunction(function () {
        /* Statements */
        _ifNotNil_2(
          _existingDelay_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _cancel_1(_existingDelay_1(_self));
          }, []),
        );
        return _existingDelayMutateInPlace_2(
          _self,
          _scheduleAfter_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _wakeup_2(_self, _frontOfQueueTime);
            }, []),
            _hyphenMinus_2(_frontOfQueueTime, _currentTime),
          ),
        );
      }, []),
    );
  }, ["self", "scheduledTime"]),
]]);
_declareMethodList_3(["Void"], "Clock", [[
  ["Clock"],
  [],
  "ewoJCXVuY2hlY2tlZENsb2NrKFByaW9yaXR5UXVldWUoKSwgbmlsLCBuaWwpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedClock_3(_PriorityQueue_0(), null, null);
  }, []),
]]);
_declareMethodList_3(["@Cache"], "Clock", [[
  ["clock"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2Nsb2NrJykgewoJCQlDbG9jaygpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "clock",
      sl.annotateFunction(function () {
        /* Statements */
        return _Clock_0();
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Clock", [[
  ["recurseEvery"],
  ["self/2", "anObject", "delayTime/0", "aClock"],
  "eyA6c2VsZi8yIDphbk9iamVjdCA6ZGVsYXlUaW1lLzAgOmFDbG9jayB8CgkJeyA6Y3VycmVudFRpbWUgOmlucHV0VmFsdWUgfAoJCQlsZXQgbmV4dERlbGF5ID0gZGVsYXlUaW1lKCk7CgkJCSgKCQkJCWlucHV0VmFsdWUuaXNOb3ROaWwgJiB7CgkJCQkJbmV4dERlbGF5LmlzTm90TmlsCgkJCQl9CgkJCSkuaWZUcnVlIHsKCQkJCVtuZXh0RGVsYXksIHNlbGYoY3VycmVudFRpbWUsIGlucHV0VmFsdWUpXQoJCQl9CgkJfS5zY2hlZHVsZUluamVjdGluZyhhbk9iamVjdCwgMCwgYUNsb2NrKQoJfQ==",
  sl.annotateFunction(function (_self_2, _anObject, _delayTime_0, _aClock) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject, _delayTime_0, _aClock",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_2, _anObject, _delayTime_0, _aClock",
    ); /* Statements */
    return _scheduleInjecting_4(
      sl.annotateFunction(function (_currentTime, _inputValue) {
        /* Statements */
        let _nextDelay = _delayTime_0();
        return _ifTrue_2(
          _ampersand_2(
            _isNotNil_1(_inputValue),
            sl.annotateFunction(function () {
              /* Statements */
              return _isNotNil_1(_nextDelay);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return [_nextDelay, _self_2(_currentTime, _inputValue)];
          }, []),
        );
      }, ["currentTime", "inputValue"]),
      _anObject,
      0n,
      _aClock,
    );
  }, ["self/2", "anObject", "delayTime/0", "aClock"]),
], [
  ["recurseEvery"],
  ["self/2", "anObject", "delayTime/0"],
  "eyA6c2VsZi8yIDphbk9iamVjdCA6ZGVsYXlUaW1lLzAgfAoJCXJlY3Vyc2VFdmVyeShzZWxmLzIsIGFuT2JqZWN0LCBkZWxheVRpbWUvMCwgc3lzdGVtLmNsb2NrKQoJfQ==",
  sl.annotateFunction(function (_self_2, _anObject, _delayTime_0) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject, _delayTime_0",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_2, _anObject, _delayTime_0",
    ); /* Statements */
    return _recurseEvery_4(_self_2, _anObject, _delayTime_0, _clock_1(_system));
  }, ["self/2", "anObject", "delayTime/0"]),
], [
  ["repeatEvery"],
  ["self/2", "delayTime/0", "aClock"],
  "eyA6c2VsZi8yIDpkZWxheVRpbWUvMCA6YUNsb2NrIHwKCQl7IDpjdXJyZW50VGltZSB8CgkJCWxldCBuZXh0RGVsYXkgPSBkZWxheVRpbWUoKTsKCQkJbmV4dERlbGF5LmlmTm90TmlsIHsKCQkJCXNlbGYoY3VycmVudFRpbWUsIG5leHREZWxheSk7CgkJCQluZXh0RGVsYXkKCQkJfQoJCX0uc2NoZWR1bGUoMCwgYUNsb2NrKQoJfQ==",
  sl.annotateFunction(function (_self_2, _delayTime_0, _aClock) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _delayTime_0, _aClock",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_2, _delayTime_0, _aClock",
    ); /* Statements */
    return _schedule_3(
      sl.annotateFunction(function (_currentTime) {
        /* Statements */
        let _nextDelay = _delayTime_0();
        return _ifNotNil_2(
          _nextDelay,
          sl.annotateFunction(function () {
            /* Statements */
            _self_2(_currentTime, _nextDelay);
            return _nextDelay;
          }, []),
        );
      }, ["currentTime"]),
      0n,
      _aClock,
    );
  }, ["self/2", "delayTime/0", "aClock"]),
], [
  ["repeatEvery"],
  ["self/2", "delayTime/0"],
  "eyA6c2VsZi8yIDpkZWxheVRpbWUvMCB8CgkJcmVwZWF0RXZlcnkoc2VsZi8yLCBkZWxheVRpbWUvMCwgc3lzdGVtLmNsb2NrKQoJfQ==",
  sl.annotateFunction(function (_self_2, _delayTime_0) {
    sl.splArityCheck(_self_2, 2, "Function definition: _self_2, _delayTime_0");
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_2, _delayTime_0",
    ); /* Statements */
    return _repeatEvery_3(_self_2, _delayTime_0, _clock_1(_system));
  }, ["self/2", "delayTime/0"]),
], [
  ["schedule"],
  ["self/1", "deltaTime", "aClock"],
  "eyA6c2VsZi8xIDpkZWx0YVRpbWUgOmFDbG9jayB8CgkJYUNsb2NrLnNjaGVkdWxlRnVuY3Rpb24oZGVsdGFUaW1lLCBzZWxmLzEpCgl9",
  sl.annotateFunction(function (_self_1, _deltaTime, _aClock) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _deltaTime, _aClock",
    ); /* Statements */
    return _scheduleFunction_3(_aClock, _deltaTime, _self_1);
  }, ["self/1", "deltaTime", "aClock"]),
], [
  ["schedule"],
  ["self/1", "deltaTime"],
  "eyA6c2VsZi8xIDpkZWx0YVRpbWUgfAoJCXNjaGVkdWxlKHNlbGYvMSwgZGVsdGFUaW1lLCBzeXN0ZW0uY2xvY2spCgl9",
  sl.annotateFunction(function (_self_1, _deltaTime) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _deltaTime",
    ); /* Statements */
    return _schedule_3(_self_1, _deltaTime, _clock_1(_system));
  }, ["self/1", "deltaTime"]),
], [
  ["schedule"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlzY2hlZHVsZShzZWxmLzEsIDAsIHN5c3RlbS5jbG9jaykKCX0=",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    return _schedule_3(_self_1, 0n, _clock_1(_system));
  }, ["self/1"]),
], [
  ["scheduleInjecting"],
  ["self/2", "anObject", "deltaTime", "aClock"],
  "eyA6c2VsZi8yIDphbk9iamVjdCA6ZGVsdGFUaW1lIDphQ2xvY2sgfAoJCWFDbG9jay5zY2hlZHVsZUZ1bmN0aW9uSW5qZWN0aW5nKGRlbHRhVGltZSwgYW5PYmplY3QsIHNlbGYvMikKCX0=",
  sl.annotateFunction(function (_self_2, _anObject, _deltaTime, _aClock) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject, _deltaTime, _aClock",
    ); /* Statements */
    return _scheduleFunctionInjecting_4(
      _aClock,
      _deltaTime,
      _anObject,
      _self_2,
    );
  }, ["self/2", "anObject", "deltaTime", "aClock"]),
], [
  ["scheduleInjecting"],
  ["self/2", "anObject", "deltaTime"],
  "eyA6c2VsZi8yIDphbk9iamVjdCA6ZGVsdGFUaW1lIHwKCQlzY2hlZHVsZUluamVjdGluZyhzZWxmLzIsIGFuT2JqZWN0LCBkZWx0YVRpbWUsIHN5c3RlbS5jbG9jaykKCX0=",
  sl.annotateFunction(function (_self_2, _anObject, _deltaTime) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject, _deltaTime",
    ); /* Statements */
    return _scheduleInjecting_4(
      _self_2,
      _anObject,
      _deltaTime,
      _clock_1(_system),
    );
  }, ["self/2", "anObject", "deltaTime"]),
], [
  ["scheduleInjecting"],
  ["self/2", "anObject"],
  "eyA6c2VsZi8yIDphbk9iamVjdCB8CgkJc2NoZWR1bGVJbmplY3Rpbmcoc2VsZi8yLCBhbk9iamVjdCwgMCwgc3lzdGVtLmNsb2NrKQoJfQ==",
  sl.annotateFunction(function (_self_2, _anObject) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _anObject",
    ); /* Statements */
    return _scheduleInjecting_4(_self_2, _anObject, 0n, _clock_1(_system));
  }, ["self/2", "anObject"]),
]]);
