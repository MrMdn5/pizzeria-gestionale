const { ThermalPrinter, PrinterTypes, CharacterSet } = require('node-thermal-printer');

const PRINTERS = {
  SALA: { ip: process.env.PRINTER_SALA_IP, port: process.env.PRINTER_SALA_PORT || 9100 },
  PIZZERIA: { ip: process.env.PRINTER_PIZZERIA_IP, port: process.env.PRINTER_PIZZERIA_PORT || 9100 },
  PANUOZZERIA: { ip: process.env.PRINTER_PANUOZZERIA_IP, port: process.env.PRINTER_PANUOZZERIA_PORT || 9100 },
  FRITTURA: { ip: process.env.PRINTER_FRITTURA_IP, port: process.env.PRINTER_FRITTURA_PORT || 9100 },
};

const createPrinter = (ip, port) => new ThermalPrinter({
  type: PrinterTypes.EPSON,
  interface: `tcp://${ip}:${port}`,
  characterSet: CharacterSet.SLOVENIA,
  removeSpecialCharacters: false,
  lineCharacter: '=',
  breakLine: true
});

const printToDepartment = async (department, order, exits) => {
  const config = PRINTERS[department];
  if (!config.ip) return;

  const printer = createPrinter(config.ip, config.port);
  const connected = await printer.isPrinterConnected();
  if (!connected) {
    console.warn(`Stampante ${department} non raggiungibile`);
    return;
  }

  printer.alignCenter();
  printer.bold(true);
  printer.setTextSize(1, 1);
  printer.println(order.tableId ? `TAVOLO ${order.table?.number}` : order.type);
  printer.bold(false);
  printer.drawLine();

  exits.forEach(exit => {
    printer.bold(true);
    printer.println(`USCITA ${exit.number}`);
    printer.bold(false);
    exit.items
      .filter(i => i.product.department === department)
      .forEach(item => {
        printer.println(`${item.quantity}x ${item.product.name}`);
        if (item.removals?.length) printer.println(`  - senza: ${item.removals.join(', ')}`);
        if (item.additions?.length) printer.println(`  + aggiunte: ${item.additions.join(', ')}`);
        if (item.notes) printer.println(`  * ${item.notes}`);
      });
    printer.newLine();
  });

  printer.drawLine();
  printer.alignRight();
  printer.println(new Date().toLocaleTimeString('it-IT'));
  printer.cut();
  await printer.execute();
};

const printOrder = async (order) => {
  const departments = ['SALA', 'PIZZERIA', 'PANUOZZERIA', 'FRITTURA'];
  const departmentExits = {};

  order.exits.forEach(exit => {
    exit.items.forEach(item => {
      const dept = item.product.department;
      if (!departmentExits[dept]) departmentExits[dept] = [];
      if (!departmentExits[dept].find(e => e.id === exit.id)) {
        departmentExits[dept].push(exit);
      }
    });
  });

  await Promise.allSettled(
    departments
      .filter(d => departmentExits[d])
      .map(d => printToDepartment(d, order, departmentExits[d]))
  );
};

module.exports = { printOrder };
