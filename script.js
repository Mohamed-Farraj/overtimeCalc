const rawData = [
  {
    "2025-10-01": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2025-10-02": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2025-10-03": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-04": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-05": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2025-10-06": {
      checkIn: "",
      checkOut: " 17:08 ",
      dayType: "",
    },
    "2025-10-07": {
      checkIn: " 09:04  (تاريخ التعين)",
      checkOut: " 17:03 ",
      dayType: "workday",
    },
    "2025-10-08": {
      checkIn: " 08:56  (تاريخ التعين)",
      checkOut: " 17:08 ",
      dayType: "workday",
    },
    "2025-10-09": {
      checkIn: "اجازة عيد النصر",
      checkOut: "اجازة عيد النصر",
      dayType: "holiday",
    },
    "2025-10-10": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-11": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-12": {
      checkIn: " 08:51  (تاريخ التعين)",
      checkOut: " 17:14 ",
      dayType: "workday",
    },
    "2025-10-13": {
      checkIn: " 08:51  (تاريخ التعين)",
      checkOut: " 17:18 ",
      dayType: "workday",
    },
    "2025-10-14": {
      checkIn: " 09:02  (تاريخ التعين)",
      checkOut: " 17:21 ",
      dayType: "workday",
    },
    "2025-10-15": {
      checkIn: " 09:10  (تاريخ التعين)",
      checkOut: " 17:13 ",
      dayType: "workday",
    },
    "2025-10-16": {
      checkIn: " 09:03  (تاريخ التعين)",
      checkOut: " 17:33 ",
      dayType: "workday",
    },
    "2025-10-17": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-18": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-19": {
      checkIn: " 08:41  (تاريخ التعين)",
      checkOut: " 17:01 ",
      dayType: "workday",
    },
    "2025-10-20": {
      checkIn: " 08:42  (تاريخ التعين)",
      checkOut: " 17:08 ",
      dayType: "workday",
    },
    "2025-10-21": {
      checkIn: " 09:58  (تاريخ التعين)",
      checkOut: " 18:07 ",
      dayType: "workday",
    },
    "2025-10-22": {
      checkIn: " 09:53  (تاريخ التعين)",
      checkOut: " 17:07 ",
      dayType: "workday",
    },
    "2025-10-23": {
      checkIn: " 08:57  (تاريخ التعين)",
      checkOut: " 17:06 ",
      dayType: "workday",
    },
    "2025-10-24": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-25": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-10-26": {
      checkIn: " 08:58  (تاريخ التعين)",
      checkOut: " 17:02 ",
      dayType: "workday",
    },
    "2025-10-27": {
      checkIn: " 08:55  (تاريخ التعين)",
      checkOut: " 17:01 ",
      dayType: "workday",
    },
    "2025-10-28": {
      checkIn: " 09:04  (تاريخ التعين)",
      checkOut: " 17:09 ",
      dayType: "workday",
    },
    "2025-10-29": {
      checkIn: " 08:59  (تاريخ التعين)",
      checkOut: " 17:27 ",
      dayType: "workday",
    },
    "2025-10-30": {
      checkIn: " 09:02  (تاريخ التعين)",
      checkOut: " 17:08 ",
      dayType: "workday",
    },
    "2025-10-31": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
  },
  {
    "2025-11-01": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-02": {
      checkIn: " 09:05  (تاريخ التعين)",
      checkOut: " 17:03 ",
      dayType: "workday",
    },
    "2025-11-03": {
      checkIn: " 09:04  (تاريخ التعين)",
      checkOut: " 18:03 ",
      dayType: "workday",
    },
    "2025-11-04": {
      checkIn: " 08:55  (تاريخ التعين)",
      checkOut: " 17:17 ",
      dayType: "workday",
    },
    "2025-11-05": {
      checkIn: " 09:00  (تاريخ التعين)",
      checkOut: " 17:18 ",
      dayType: "workday",
    },
    "2025-11-06": {
      checkIn: " 08:59  (تاريخ التعين)",
      checkOut: " 17:22 ",
      dayType: "workday",
    },
    "2025-11-07": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-08": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-09": {
      checkIn: " 08:49  (تاريخ التعين)",
      checkOut: " 17:58 ",
      dayType: "workday",
    },
    "2025-11-10": {
      checkIn: " 08:52  (تاريخ التعين)",
      checkOut: " 17:30 ",
      dayType: "workday",
    },
    "2025-11-11": {
      checkIn: " 08:55  (تاريخ التعين)",
      checkOut: " 18:01 ",
      dayType: "workday",
    },
    "2025-11-12": {
      checkIn: " 09:06  (تاريخ التعين)",
      checkOut: " 17:32 ",
      dayType: "workday",
    },
    "2025-11-13": {
      checkIn: " 09:25  (تاريخ التعين)",
      checkOut: " 17:52 ",
      dayType: "workday",
    },
    "2025-11-14": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-15": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-16": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2025-11-17": {
      checkIn: " 09:05  (تاريخ التعين)",
      checkOut: " 17:19 ",
      dayType: "workday",
    },
    "2025-11-18": {
      checkIn: " 09:24  (تاريخ التعين)",
      checkOut: " 17:22 ",
      dayType: "workday",
    },
    "2025-11-19": {
      checkIn: " 09:10  (تاريخ التعين)",
      checkOut: " 17:12 ",
      dayType: "workday",
    },
    "2025-11-20": {
      checkIn: " 10:05 (تأخير 5 د) (تاريخ التعين)",
      checkOut: " 17:17 ",
      dayType: "workday",
    },
    "2025-11-21": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-22": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-23": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2025-11-24": {
      checkIn: " 09:05  (تاريخ التعين)",
      checkOut: " 17:20 ",
      dayType: "workday",
    },
    "2025-11-25": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:18 ",
      dayType: "workday",
    },
    "2025-11-26": {
      checkIn: " 09:38  (تاريخ التعين)",
      checkOut: " 17:39 ",
      dayType: "workday",
    },
    "2025-11-27": {
      checkIn: " 09:19  (تاريخ التعين)",
      checkOut: " 18:05 ",
      dayType: "workday",
    },
    "2025-11-28": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-29": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-11-30": {
      checkIn: " 09:17  (تاريخ التعين)",
      checkOut: " 17:22 ",
      dayType: "workday",
    },
  },
  {
    "2025-12-01": {
      checkIn: " 09:24  (تاريخ التعين)",
      checkOut: " 18:02 ",
      dayType: "workday",
    },
    "2025-12-02": {
      checkIn: " 09:26  (تاريخ التعين)",
      checkOut: " 17:29 ",
      dayType: "workday",
    },
    "2025-12-03": {
      checkIn: " 09:27  (تاريخ التعين)",
      checkOut: " 17:48 ",
      dayType: "workday",
    },
    "2025-12-04": {
      checkIn: " 09:34  (تاريخ التعين)",
      checkOut: " 17:18 ",
      dayType: "workday",
    },
    "2025-12-05": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-06": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-07": {
      checkIn: " 09:33  (تاريخ التعين)",
      checkOut: " 17:17 ",
      dayType: "workday",
    },
    "2025-12-08": {
      checkIn: " 09:16  (تاريخ التعين)",
      checkOut: " 17:24 ",
      dayType: "workday",
    },
    "2025-12-09": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:37 ",
      dayType: "workday",
    },
    "2025-12-10": {
      checkIn: " 09:34  (تاريخ التعين)",
      checkOut: " 17:58 ",
      dayType: "workday",
    },
    "2025-12-11": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:25 ",
      dayType: "workday",
    },
    "2025-12-12": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-13": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-14": {
      checkIn: " 09:23  (تاريخ التعين)",
      checkOut: " 17:26 ",
      dayType: "workday",
    },
    "2025-12-15": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 18:02 ",
      dayType: "workday",
    },
    "2025-12-16": {
      checkIn: " 09:30  (تاريخ التعين)",
      checkOut: " 17:07 ",
      dayType: "workday",
    },
    "2025-12-17": {
      checkIn: " 09:30  (تاريخ التعين)",
      checkOut: " 17:16 ",
      dayType: "workday",
    },
    "2025-12-18": {
      checkIn: " 09:47  (تاريخ التعين)",
      checkOut: " 17:17 ",
      dayType: "workday",
    },
    "2025-12-19": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-20": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-21": {
      checkIn: " 09:59  (تاريخ التعين)",
      checkOut: " 17:06 ",
      dayType: "workday",
    },
    "2025-12-22": {
      checkIn: " 09:42  (تاريخ التعين)",
      checkOut: " 17:29 ",
      dayType: "workday",
    },
    "2025-12-23": {
      checkIn: " 09:44  (تاريخ التعين)",
      checkOut: " 17:23 ",
      dayType: "workday",
    },
    "2025-12-24": {
      checkIn: " 09:55  (تاريخ التعين)",
      checkOut: " 17:19 ",
      dayType: "workday",
    },
    "2025-12-25": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:25 ",
      dayType: "workday",
    },
    "2025-12-26": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-27": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2025-12-28": {
      checkIn: " 09:58  (تاريخ التعين)",
      checkOut: " 17:29 ",
      dayType: "workday",
    },
    "2025-12-29": {
      checkIn: " 10:11 (تأخير 11 د) (تاريخ التعين)",
      checkOut: " 17:25 ",
      dayType: "workday",
    },
    "2025-12-30": {
      checkIn: " 09:45  (تاريخ التعين)",
      checkOut: " 17:23 ",
      dayType: "workday",
    },
    "2025-12-31": {
      checkIn: " 09:45  (تاريخ التعين)",
      checkOut: " 17:19 ",
      dayType: "workday",
    },
  },
  {
    "2026-01-01": {
      checkIn: " 09:30  (تاريخ التعين)",
      checkOut: " 17:15 ",
      dayType: "workday",
    },
    "2026-01-02": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-03": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-04": {
      checkIn: " 09:50  (تاريخ التعين)",
      checkOut: " 17:20 ",
      dayType: "workday",
    },
    "2026-01-05": {
      checkIn: " 09:28  (تاريخ التعين)",
      checkOut: " 17:25 ",
      dayType: "workday",
    },
    "2026-01-06": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:24 ",
      dayType: "workday",
    },
    "2026-01-07": {
      checkIn: "عيد الميلاد المجيد",
      checkOut: "عيد الميلاد المجيد",
      dayType: "holiday",
    },
    "2026-01-08": {
      checkIn: " 09:41  (تاريخ التعين)",
      checkOut: " 17:19 ",
      dayType: "workday",
    },
    "2026-01-09": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-10": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-11": {
      checkIn: " 09:28  (تاريخ التعين)",
      checkOut: " 18:32 ",
      dayType: "workday",
    },
    "2026-01-12": {
      checkIn: " 09:16  (تاريخ التعين)",
      checkOut: " 17:31 ",
      dayType: "workday",
    },
    "2026-01-13": {
      checkIn: " 09:49  (تاريخ التعين)",
      checkOut: " 17:34 ",
      dayType: "workday",
    },
    "2026-01-14": {
      checkIn: " 09:30  (تاريخ التعين)",
      checkOut: " 17:08 ",
      dayType: "workday",
    },
    "2026-01-15": {
      checkIn: " 09:34  (تاريخ التعين)",
      checkOut: " 16:55 (قبل الميعاد 5 د)",
      dayType: "workday",
    },
    "2026-01-16": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-17": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-18": {
      checkIn: " 09:25  (تاريخ التعين)",
      checkOut: " 17:54 ",
      dayType: "workday",
    },
    "2026-01-19": {
      checkIn: " 09:08  (تاريخ التعين)",
      checkOut: " 17:06 ",
      dayType: "workday",
    },
    "2026-01-20": {
      checkIn: " 09:23  (تاريخ التعين)",
      checkOut: " 17:15 ",
      dayType: "workday",
    },
    "2026-01-21": {
      checkIn: " 09:54  (تاريخ التعين)",
      checkOut: " 17:37 ",
      dayType: "workday",
    },
    "2026-01-22": {
      checkIn: " 09:41  (تاريخ التعين)",
      checkOut: " 17:07 ",
      dayType: "workday",
    },
    "2026-01-23": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-24": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-25": {
      checkIn: " 09:24  (تاريخ التعين)",
      checkOut: " 17:01 ",
      dayType: "workday",
    },
    "2026-01-26": {
      checkIn: " 09:22  (تاريخ التعين)",
      checkOut: " 17:18 ",
      dayType: "workday",
    },
    "2026-01-27": {
      checkIn: " 09:44  (تاريخ التعين)",
      checkOut: " 16:50 (قبل الميعاد 10 د)",
      dayType: "workday",
    },
    "2026-01-28": {
      checkIn: " 09:40  (تاريخ التعين)",
      checkOut: " 17:23 ",
      dayType: "workday",
    },
    "2026-01-29": {
      checkIn: "ثورة ٢٥ يناير وعيد الشرطة",
      checkOut: "ثورة ٢٥ يناير وعيد الشرطة",
      dayType: "holiday",
    },
    "2026-01-30": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-01-31": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
  },
  {
    "2026-02-01": {
      checkIn: " 10:00  (تاريخ التعين)",
      checkOut: " 17:12 ",
      dayType: "workday",
    },
    "2026-02-02": {
      checkIn: " 09:34  (تاريخ التعين)",
      checkOut: " 17:07 ",
      dayType: "workday",
    },
    "2026-02-03": {
      checkIn: " 09:33  (تاريخ التعين)",
      checkOut: " 17:07 ",
      dayType: "workday",
    },
    "2026-02-04": {
      checkIn: " 10:07 (تأخير 7 د) (تاريخ التعين)",
      checkOut: " 17:48 ",
      dayType: "workday",
    },
    "2026-02-05": {
      checkIn: " 09:26  (تاريخ التعين)",
      checkOut: " 17:09 ",
      dayType: "workday",
    },
    "2026-02-06": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-07": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-08": {
      checkIn: " 09:23  (تاريخ التعين)",
      checkOut: " 17:54 ",
      dayType: "workday",
    },
    "2026-02-09": {
      checkIn: " 09:32  (تاريخ التعين)",
      checkOut: " 17:27 ",
      dayType: "workday",
    },
    "2026-02-10": {
      checkIn: " 09:37  (تاريخ التعين)",
      checkOut: " 17:13 ",
      dayType: "workday",
    },
    "2026-02-11": {
      checkIn: " 09:49  (تاريخ التعين)",
      checkOut: " 17:08 ",
      dayType: "workday",
    },
    "2026-02-12": {
      checkIn: " 09:20  (تاريخ التعين)",
      checkOut: " 18:15 ",
      dayType: "workday",
    },
    "2026-02-13": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-14": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-15": {
      checkIn: " 09:23  (تاريخ التعين)",
      checkOut: " 17:00 ",
      dayType: "workday",
    },
    "2026-02-16": {
      checkIn: " 09:22  (تاريخ التعين)",
      checkOut: " 17:03 ",
      dayType: "workday",
    },
    "2026-02-17": {
      checkIn: " 09:46  (تاريخ التعين)",
      checkOut: " 17:05 ",
      dayType: "workday",
    },
    "2026-02-18": {
      checkIn: " 09:53  (تاريخ التعين)",
      checkOut: " 18:06 ",
      dayType: "workday",
    },
    "2026-02-19": {
      checkIn: " 09:52 (تأخير 1 س و 22 د)",
      checkOut: " 15:13 ",
      dayType: "workday",
    },
    "2026-02-20": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-21": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-22": {
      checkIn: " 09:08 (تأخير 38 د)",
      checkOut: " 15:41 ",
      dayType: "workday",
    },
    "2026-02-23": {
      checkIn: " 09:05 (تأخير 35 د)",
      checkOut: " 15:54 ",
      dayType: "workday",
    },
    "2026-02-24": {
      checkIn: " 08:42 (تأخير 12 د)",
      checkOut: " 15:17 ",
      dayType: "workday",
    },
    "2026-02-25": {
      checkIn: " 09:18 (تأخير 48 د)",
      checkOut: " 15:21 ",
      dayType: "workday",
    },
    "2026-02-26": {
      checkIn: " 09:33 (تأخير 1 س و 3 د)",
      checkOut: " 14:53 ",
      dayType: "workday",
    },
    "2026-02-27": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-02-28": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
  },
  {
    "2026-03-01": {
      checkIn: " 09:38 (تأخير 1 س و 8 د)",
      checkOut: " 15:37 ",
      dayType: "workday",
    },
    "2026-03-02": {
      checkIn: " 08:46 (تأخير 16 د)",
      checkOut: " 15:25 ",
      dayType: "workday",
    },
    "2026-03-03": {
      checkIn: " 08:20 ",
      checkOut: " 14:43 ",
      dayType: "workday",
    },
    "2026-03-04": {
      checkIn: " 09:43 (تأخير 1 س و 13 د)",
      checkOut: " 15:18 ",
      dayType: "workday",
    },
    "2026-03-05": {
      checkIn: " 09:04 (تأخير 34 د)",
      checkOut: " 14:43 ",
      dayType: "workday",
    },
    "2026-03-06": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-07": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-08": {
      checkIn: " 09:23 (تأخير 53 د)",
      checkOut: " 15:25 ",
      dayType: "workday",
    },
    "2026-03-09": {
      checkIn: " 09:25 (تأخير 55 د)",
      checkOut: " 15:39 ",
      dayType: "workday",
    },
    "2026-03-10": {
      checkIn: " 09:36 (تأخير 1 س و 6 د)",
      checkOut: " 15:39 ",
      dayType: "workday",
    },
    "2026-03-11": {
      checkIn: " 09:51 (تأخير 1 س و 21 د)",
      checkOut: " 15:56 ",
      dayType: "workday",
    },
    "2026-03-12": {
      checkIn: " 09:46 (تأخير 1 س و 16 د)",
      checkOut: " 15:58 ",
      dayType: "workday",
    },
    "2026-03-13": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-14": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-15": {
      checkIn: " 09:42 (تأخير 1 س و 12 د)",
      checkOut: " 16:06 ",
      dayType: "workday",
    },
    "2026-03-16": {
      checkIn: " 08:09 ",
      checkOut: " 16:32 ",
      dayType: "workday",
    },
    "2026-03-17": {
      checkIn: " 09:50 (تأخير 1 س و 20 د)",
      checkOut: " 16:10 ",
      dayType: "workday",
    },
    "2026-03-18": {
      checkIn: " 07:49 ",
      checkOut: " 14:33 ",
      dayType: "workday",
    },
    "2026-03-19": {
      checkIn: "عيد الفطر المبارك",
      checkOut: "عيد الفطر المبارك",
      dayType: "holiday",
    },
    "2026-03-20": {
      checkIn: "عيد الفطر المبارك",
      checkOut: "عيد الفطر المبارك",
      dayType: "holiday",
    },
    "2026-03-21": {
      checkIn: "عيد الفطر المبارك",
      checkOut: "عيد الفطر المبارك",
      dayType: "holiday",
    },
    "2026-03-22": {
      checkIn: "عيد الفطر المبارك",
      checkOut: "عيد الفطر المبارك",
      dayType: "holiday",
    },
    "2026-03-23": {
      checkIn: "عيد الفطر المبارك",
      checkOut: "عيد الفطر المبارك",
      dayType: "holiday",
    },
    "2026-03-24": {
      checkIn: " 09:37 (تأخير 1 س و 7 د)",
      checkOut: " 16:56 ",
      dayType: "workday",
    },
    "2026-03-25": {
      checkIn: "سوء الأحوال الجوية",
      checkOut: "سوء الأحوال الجوية",
      dayType: "holiday",
    },
    "2026-03-26": {
      checkIn: "سوء الأحوال الجوية",
      checkOut: "سوء الأحوال الجوية",
      dayType: "holiday",
    },
    "2026-03-27": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-28": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-03-29": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-03-30": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-03-31": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
  },
  {
    "2026-04-01": {
      checkIn: " 07:50 ",
      checkOut: " 17:16 ",
      dayType: "workday",
    },
    "2026-04-02": {
      checkIn: " 08:16 ",
      checkOut: " 16:39 ",
      dayType: "workday",
    },
    "2026-04-03": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-04": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-05": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-04-06": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-04-07": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-04-08": {
      checkIn: "غياب",
      checkOut: "غياب",
      dayType: "absent",
    },
    "2026-04-09": {
      checkIn: " 09:10 (تأخير 40 د)",
      checkOut: " 17:29 ",
      dayType: "workday",
    },
    "2026-04-10": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-11": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-12": {
      checkIn: " 08:47 (تأخير 17 د)",
      checkOut: " 19:08 ",
      dayType: "workday",
    },
    "2026-04-13": {
      checkIn: "اجازه شم النسيم",
      checkOut: "اجازه شم النسيم",
      dayType: "holiday",
    },
    "2026-04-14": {
      checkIn: " 09:43 (تأخير 1 س و 13 د)",
      checkOut: " 18:01 ",
      dayType: "workday",
    },
    "2026-04-15": {
      checkIn: " 09:28 (تأخير 58 د)",
      checkOut: " 18:49 ",
      dayType: "workday",
    },
    "2026-04-16": {
      checkIn: " 09:33 (تأخير 1 س و 3 د)",
      checkOut: " 17:58 ",
      dayType: "workday",
    },
    "2026-04-17": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-18": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-19": {
      checkIn: " 09:00 (تأخير 30 د)",
      checkOut: " 17:13 ",
      dayType: "workday",
    },
    "2026-04-20": {
      checkIn: " 09:35 (تأخير 1 س و 5 د)",
      checkOut: " 18:13 ",
      dayType: "workday",
    },
    "2026-04-21": {
      checkIn: " 09:08 (تأخير 38 د)",
      checkOut: " 19:39 ",
      dayType: "workday",
    },
    "2026-04-22": {
      checkIn: " 09:08 (تأخير 38 د)",
      checkOut: " 20:20 ",
      dayType: "workday",
    },
    "2026-04-23": {
      checkIn: " 09:24 (تأخير 54 د)",
      checkOut: " 17:12 ",
      dayType: "workday",
    },
    "2026-04-24": {
      checkIn: "غير مكلف",
      checkOut: "غير مكلف",
      dayType: "weekend",
    },
    "2026-04-25": {
      checkIn: "إجازة تحرير سيناء",
      checkOut: "إجازة تحرير سيناء",
      dayType: "holiday",
    },
    "2026-04-26": {
      checkIn: " 09:22 (تأخير 52 د)",
      checkOut: " 19:06 ",
      dayType: "workday",
    },
    "2026-04-27": {
      checkIn: " 09:26 (تأخير 56 د)",
      checkOut: " 18:22 ",
      dayType: "workday",
    },
    "2026-04-28": {
      checkIn: " 09:31 (تأخير 1 س و 1 د)",
      checkOut: " 18:58 ",
      dayType: "workday",
    },
    "2026-04-29": {
      checkIn: " 09:40 (تأخير 1 س و 10 د)",
      checkOut: " 18:13 ",
      dayType: "workday",
    },
    "2026-04-30": {
      checkIn: " 09:35 (تأخير 1 س و 5 د)",
      checkOut: " 18:15 ",
      dayType: "workday",
    },
  },
];
const EXPECTED_HOURS_PER_WORKDAY = 8;
const WORKDAY_MINUTES = EXPECTED_HOURS_PER_WORKDAY * 60;

function parseTimeString(str) {
  if (!str) return null;
  const match = str.match(/(\d{2}):(\d{2})/);
  if (match) {
    return { hour: parseInt(match[1], 10), minute: parseInt(match[2], 10) };
  }
  return null;
}

function format12Hour(timeObj) {
  if (!timeObj) return "";
  let { hour, minute } = timeObj;
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  hour = hour ? hour : 12;
  const minStr = minute < 10 ? "0" + minute : minute;
  return `${hour}:${minStr} ${ampm}`;
}

function calculateDiffMinutes(inTime, outTime) {
  if (!inTime || !outTime) return 0;
  const inMins = inTime.hour * 60 + inTime.minute;
  const outMins = outTime.hour * 60 + outTime.minute;
  return Math.max(0, outMins - inMins);
}

function formatHours(totalMinutes) {
  const isNegative = totalMinutes < 0;
  const absMins = Math.abs(totalMinutes);
  const h = Math.floor(absMins / 60);
  const m = absMins % 60;
  const prefix = isNegative ? "-" : "";
  return `${prefix}${h}h ${m}m`;
}

document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#attendanceTable tbody");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const monthIndicator = document.getElementById("monthIndicator");

  let currentIndex = 0;

  function renderData(index) {
    tableBody.innerHTML = "";
    let totalWorkedMinutes = 0;
    let expectedWorkMinutes = 0;
    let absenceDaysCount = 0;

    if (rawData.length === 0) return;

    const monthData = rawData[index];

    // Set an indicator based on the first valid date of this object
    const dates = Object.keys(monthData);
    if (dates.length > 0) {
      const firstDate = new Date(dates[0]);
      monthIndicator.textContent = firstDate.toLocaleString("default", {
        month: "long",
        year: "numeric",
      });
    } else {
      monthIndicator.textContent = `Record ${index + 1}`;
    }

    for (const [date, info] of Object.entries(monthData)) {
      const inTime = parseTimeString(info.checkIn);
      const outTime = parseTimeString(info.checkOut);

      let workedMinutes = calculateDiffMinutes(inTime, outTime);
      let currentExpectedMinutes = 0;

      let expectedMinutesForDay = WORKDAY_MINUTES;
      // Ramadan special case: 9 AM to 3 PM (6 hours)
      if (date >= "2026-02-19" && date <= "2026-03-18") {
        expectedMinutesForDay = 6 * 60;
      }

      if (info.dayType === "absent") {
        absenceDaysCount++;
        currentExpectedMinutes = 0; // Absence expects no hours, preventing automatic undertime deduction
      } else if (info.dayType === "workday") {
        currentExpectedMinutes = expectedMinutesForDay;
      }

      totalWorkedMinutes += workedMinutes;
      expectedWorkMinutes += currentExpectedMinutes;

      let overtimeMinutes = workedMinutes - currentExpectedMinutes;

      let inDisplay = format12Hour(inTime) || info.checkIn;
      let outDisplay = format12Hour(outTime) || info.checkOut;

      let overtimeColorClass = "";
      let overtimeStr = "";

      if (info.dayType === "absent") {
        overtimeStr = "0h 0m";
        overtimeColorClass = "";
      } else {
        if (overtimeMinutes > 0) {
          overtimeStr = `+${formatHours(overtimeMinutes)}`;
          overtimeColorClass = "text-green";
        } else if (overtimeMinutes < 0) {
          overtimeStr = `${formatHours(overtimeMinutes)}`;
          overtimeColorClass = "text-red";
        } else {
          overtimeStr = "0h 0m";
        }

        if (info.dayType !== "workday" && info.dayType !== "absent") {
          overtimeStr = "-";
          overtimeColorClass = "";
        }
      }

      let displayedWorkedHours = "-";
      if (info.dayType === "absent") {
        displayedWorkedHours = "0h 0m";
      } else if (workedMinutes > 0) {
        displayedWorkedHours = formatHours(workedMinutes);
      }

      const tr = document.createElement("tr");
      tr.innerHTML = `
                <td>${date}</td>
                <td>${info.dayType}</td>
                <td>${inDisplay}</td>
                <td>${outDisplay}</td>
                <td>${displayedWorkedHours}</td>
                <td class="${overtimeColorClass}">${overtimeStr}</td>
            `;
      tableBody.appendChild(tr);
    }

    const overtimeTotal = totalWorkedMinutes - expectedWorkMinutes;
    document.getElementById("totalExpected").textContent =
      formatHours(expectedWorkMinutes);
    document.getElementById("totalWorked").textContent =
      formatHours(totalWorkedMinutes);

    const overtimeEl = document.getElementById("totalOvertime");
    overtimeEl.textContent =
      (overtimeTotal >= 0 ? "+" : "") + formatHours(overtimeTotal);
    overtimeEl.className =
      overtimeTotal >= 0 ? "text-green font-bold" : "text-red font-bold";

    document.getElementById("totalAbsence").textContent = absenceDaysCount;

    // Update button states
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === rawData.length - 1;
  }

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderData(currentIndex);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < rawData.length - 1) {
      currentIndex++;
      renderData(currentIndex);
    }
  });

  // Initial render
  renderData(currentIndex);
});
